import { describe, it, expect, afterEach } from 'vitest';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import { WebSocket, type WebSocketServer } from 'ws';
import { createDefaultDocument, type PigeonDocument } from '@lit-pigeon/core';
import { DocumentStore } from '../src/store/document-store.js';
import { startBridge, LIVE_DOCUMENT_ID } from '../src/bridge.js';
import { connectMcpBridge } from '../src/browser.js';

let wss: WebSocketServer;
afterEach(() => new Promise((resolve) => {
  for (const client of wss.clients) client.terminate();
  wss.close(resolve);
}));

async function start() {
  const store = new DocumentStore();
  wss = startBridge(store, 'secret', 0);
  await once(wss, 'listening');
  const url = `ws://127.0.0.1:${(wss.address() as AddressInfo).port}/?token=`;
  return { store, url };
}

async function connectEditor(url: string, doc: PigeonDocument) {
  const socket = new WebSocket(url + 'secret');
  await once(socket, 'open');
  socket.send(JSON.stringify(doc));
  return socket;
}

describe('live editor bridge', () => {
  it('refuses a connection without the right token', async () => {
    const { url } = await start();
    const socket = new WebSocket(url + 'wrong');
    const [error] = await once(socket, 'error');
    expect(String(error)).toContain('401');
  });

  it('exposes the connected editor document as "live" and removes it on disconnect', async () => {
    const { store, url } = await start();
    const socket = await connectEditor(url, createDefaultDocument('On screen'));
    await expect.poll(() => store.list()).toMatchObject([{ id: LIVE_DOCUMENT_ID, name: 'On screen' }]);

    socket.close();
    await expect.poll(() => store.has(LIVE_DOCUMENT_ID)).toBe(false);
  });

  it('sends a tool edit of the live document to the editor', async () => {
    const { store, url } = await start();
    const socket = await connectEditor(url, createDefaultDocument());
    await expect.poll(() => store.has(LIVE_DOCUMENT_ID)).toBe(true);

    const received = once(socket, 'message');
    const { row, columnIds } = store.addRow(LIVE_DOCUMENT_ID);
    store.addBlock(LIVE_DOCUMENT_ID, row.id, columnIds[0], 'button', { content: 'From the agent' });
    const [data] = await received;
    expect(JSON.parse(String(data)).body.rows.at(-1).id).toBe(row.id);
  });

  it('does not send edits of other documents to the editor', async () => {
    const { store, url } = await start();
    const socket = await connectEditor(url, createDefaultDocument());
    await expect.poll(() => store.has(LIVE_DOCUMENT_ID)).toBe(true);
    let messages = 0;
    socket.on('message', () => messages++);

    store.addRow(store.create().id);
    store.setMetadata(LIVE_DOCUMENT_ID, { name: 'Renamed' });
    await expect.poll(() => messages).toBe(1);
  });

  it('rejects an agent edit that makes the live document invalid', async () => {
    const { store, url } = await start();
    const socket = await connectEditor(url, createDefaultDocument());
    await expect.poll(() => store.has(LIVE_DOCUMENT_ID)).toBe(true);
    let messages = 0;
    socket.on('message', () => messages++);

    expect(() => store.setMetadata(LIVE_DOCUMENT_ID, { name: 42 as unknown as string })).toThrow('Edit rejected');
    expect(store.validate(LIVE_DOCUMENT_ID)).toEqual([]);
    store.setMetadata(LIVE_DOCUMENT_ID, { name: 'Still connected' });
    await expect.poll(() => messages).toBe(1);
  });

  it('closes an editor that sends an invalid document', async () => {
    const { url } = await start();
    const socket = await connectEditor(url, { nope: true } as unknown as PigeonDocument);
    const [code] = await once(socket, 'close');
    expect(code).toBe(4001);
  });

  it('lets a second editor take over from the first', async () => {
    const { store, url } = await start();
    const first = await connectEditor(url, createDefaultDocument('First'));
    const closed = once(first, 'close');
    await connectEditor(url, createDefaultDocument('Second'));
    expect((await closed)[0]).toBe(4000);
    await expect.poll(() => store.list()[0]?.name).toBe('Second');
  });
});

describe('connectMcpBridge', () => {
  it('sends the editor document on connect and on change, and applies agent edits', async () => {
    const { store, url } = await start();
    (globalThis as { WebSocket: unknown }).WebSocket = WebSocket;
    let doc = createDefaultDocument('Draft');
    const applied: PigeonDocument[] = [];
    const editor = Object.assign(new EventTarget(), {
      getDocument: () => doc,
      applyDocument: (next: PigeonDocument) => { applied.push(next); doc = next; },
    });

    const disconnect = connectMcpBridge(editor, url + 'secret');
    await expect.poll(() => store.list()[0]?.name).toBe('Draft');

    doc = { ...doc, metadata: { ...doc.metadata, name: 'Edited by hand' } };
    editor.dispatchEvent(new Event('pigeon:change'));
    await expect.poll(() => store.list()[0]?.name).toBe('Edited by hand');

    store.setMetadata(LIVE_DOCUMENT_ID, { name: 'Edited by agent' });
    await expect.poll(() => applied[0]?.metadata.name).toBe('Edited by agent');

    disconnect();
    await expect.poll(() => store.has(LIVE_DOCUMENT_ID)).toBe(false);
  });
});
