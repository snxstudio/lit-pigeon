import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { InMemorySnapshotStorage, createDefaultDocument, type Renderer, type SnapshotStorage } from '@lit-pigeon/core';
import '../src/editor.js';
import '../src/components/history/pigeon-version-history.js';
import type { PigeonEditor } from '../src/editor.js';

let editor: PigeonEditor;

async function mount(snapshotStorage?: SnapshotStorage) {
  editor = document.createElement('pigeon-editor') as PigeonEditor;
  editor.document = createDefaultDocument('Original');
  editor.config = { snapshotStorage };
  document.body.appendChild(editor);
  await editor.updateComplete;
}

const names = async (storage: SnapshotStorage) =>
  Promise.all((await storage.list()).map(async (s) => (await storage.get(s.id))!.document.metadata.name));

const historyButton = () =>
  editor.renderRoot.querySelector('pigeon-toolbar')!.renderRoot.querySelector<HTMLButtonElement>('[data-action="history"]');

async function openHistory() {
  historyButton()!.click();
  return vi.waitFor(() => {
    const root = editor.renderRoot.querySelector('pigeon-version-history')!.renderRoot;
    expect(root.querySelector('p, li')).toBeTruthy();
    return root;
  });
}

describe('version history', () => {
  beforeEach(() => void vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] }));
  afterEach(() => {
    editor.remove();
    vi.useRealTimers();
  });

  it('saves one version a minute after the first edit, holding the latest one', async () => {
    const storage = new InMemorySnapshotStorage();
    await mount(storage);
    await vi.advanceTimersByTimeAsync(120_000);
    expect(await names(storage)).toEqual([]);

    editor.applyDocument(createDefaultDocument('First edit'));
    await vi.advanceTimersByTimeAsync(40_000);
    editor.applyDocument(createDefaultDocument('Second edit'));
    await vi.advanceTimersByTimeAsync(20_000);
    expect(await names(storage)).toEqual(['Second edit']);
    await vi.advanceTimersByTimeAsync(120_000);
    expect(await names(storage)).toEqual(['Second edit']);
  });

  it('saves unsaved edits when the editor is removed', async () => {
    const storage = new InMemorySnapshotStorage();
    await mount(storage);
    editor.applyDocument(createDefaultDocument('Edited'));
    editor.remove();
    expect(await names(storage)).toEqual(['Edited']);
  });

  it('saves unsaved edits to their own history before another document replaces them', async () => {
    const first = new InMemorySnapshotStorage();
    const second = new InMemorySnapshotStorage();
    await mount(first);
    editor.applyDocument(createDefaultDocument('Edited'));
    editor.config = { snapshotStorage: second };
    editor.document = createDefaultDocument('Another email');
    await editor.updateComplete;
    await vi.advanceTimersByTimeAsync(120_000);
    expect(await names(first)).toEqual(['Edited']);
    expect(await names(second)).toEqual([]);
  });

  it('lists versions newest first and restores one as an undoable step', async () => {
    const storage = new InMemorySnapshotStorage();
    await mount(storage);
    for (const name of ['Older', 'Newer']) {
      editor.applyDocument(createDefaultDocument(name));
      await vi.advanceTimersByTimeAsync(60_000);
    }
    const root = await openHistory();
    const times = [...root.querySelectorAll('time')].map((el) => el.dateTime);
    expect(times).toHaveLength(2);
    expect(times[0] > times[1]).toBe(true);

    root.querySelectorAll<HTMLButtonElement>('[data-action="restore"]')[1].click();
    await vi.waitFor(() => expect(editor.getDocument().metadata.name).toBe('Older'));
    await vi.waitFor(() => expect(editor.renderRoot.querySelector('pigeon-version-history')).toBeNull());
    editor.undo();
    expect(editor.getDocument().metadata.name).toBe('Newer');
  });

  it('previews a version without changing the document', async () => {
    const storage = new InMemorySnapshotStorage();
    await mount(storage);
    editor.renderer = { render: async () => ({ html: '', errors: [] }) } as unknown as Renderer;
    await storage.save({ id: 'old', document: createDefaultDocument('Old'), createdAt: '2026-01-01T00:00:00Z' });
    const root = await openHistory();
    root.querySelector<HTMLButtonElement>('[data-action="preview"]')!.click();
    await vi.waitFor(() => expect(root.querySelector('pigeon-preview')!.doc?.metadata.name).toBe('Old'));
    expect(root.querySelector('pigeon-preview')!.open).toBe(true);
    expect(editor.getDocument().metadata.name).toBe('Original');
  });

  it('closes the dialog when the editor is moved in the page', async () => {
    await mount(new InMemorySnapshotStorage());
    await openHistory();
    editor.remove();
    document.body.appendChild(editor);
    await editor.updateComplete;
    expect(editor.renderRoot.querySelector('pigeon-version-history')).toBeNull();
  });

  it('ignores the editing shortcuts while the dialog is open', async () => {
    await mount(new InMemorySnapshotStorage());
    editor.applyDocument(createDefaultDocument('Edited'));
    const root = await openHistory();
    root.querySelector('dialog')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'z', ctrlKey: true, bubbles: true, composed: true }),
    );
    expect(editor.getDocument().metadata.name).toBe('Edited');
  });

  it('reports storage failures as snapshot-error', async () => {
    const error = new Error('offline');
    const fail = () => Promise.reject(error);
    await mount({ list: fail, get: fail, save: fail });
    const operations: string[] = [];
    editor.addEventListener('snapshot-error', (e) => {
      const { detail } = e as CustomEvent;
      expect(detail.error).toBe(error);
      operations.push(detail.operation);
    });
    await editor.saveSnapshot();
    const root = await openHistory();
    expect(root.querySelector('[role="alert"]')).toBeTruthy();
    expect(operations).toEqual(['save', 'list']);
  });

  it('keeps the document when a version cannot be loaded', async () => {
    await mount({
      list: async () => [{ id: 'gone', createdAt: '2026-01-01T00:00:00Z' }],
      get: async () => null,
      save: async () => {},
    });
    const root = await openHistory();
    root.querySelector<HTMLButtonElement>('[data-action="restore"]')!.click();
    await vi.waitFor(() => expect(root.querySelector('[role="alert"]')).toBeTruthy());
    expect(editor.getDocument().metadata.name).toBe('Original');
  });

  it('shows no History button without a storage or when read-only', async () => {
    await mount();
    expect(historyButton()).toBeNull();
    editor.config = { snapshotStorage: new InMemorySnapshotStorage() };
    await editor.updateComplete;
    expect(historyButton()).toBeTruthy();
    editor.readonly = true;
    await editor.updateComplete;
    expect(historyButton()).toBeNull();
  });
});
