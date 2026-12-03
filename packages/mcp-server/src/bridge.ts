import { timingSafeEqual } from 'node:crypto';
import type { IncomingMessage } from 'node:http';
import { WebSocketServer, type WebSocket } from 'ws';
import type { DocumentStore } from './store/document-store.js';

/** The id the connected editor's document has in the store. */
export const LIVE_DOCUMENT_ID = 'live';

/**
 * Listens on 127.0.0.1 for one `<pigeon-editor>` (see `connectMcpBridge` in
 * `@lit-pigeon/mcp-server/browser`). The editor's document appears in the
 * store as `live`, so every document tool reads and edits what is on screen.
 * Each message, in either direction, is the whole document as JSON.
 */
export function startBridge(store: DocumentStore, token: string, port: number): WebSocketServer {
  const expected = Buffer.from(token);
  let editor: WebSocket | undefined;
  let editorJson = '';

  const wss = new WebSocketServer({
    host: '127.0.0.1',
    port,
    verifyClient: ({ req }: { req: IncomingMessage }) => {
      const given = Buffer.from(new URL(req.url ?? '', 'ws://127.0.0.1').searchParams.get('token') ?? '');
      return given.length === expected.length && timingSafeEqual(given, expected);
    },
  });

  wss.on('connection', (socket) => {
    editor?.close(4000, 'Another editor connected');
    editor = socket;
    socket.on('message', (data) => {
      try {
        store.load(JSON.parse(String(data)), LIVE_DOCUMENT_ID);
        editorJson = String(data);
      } catch {
        socket.close(4001, 'Invalid document');
      }
    });
    socket.on('close', () => {
      if (editor !== socket) return;
      editor = undefined;
      store.delete(LIVE_DOCUMENT_ID);
    });
  });

  store.onChange = (id, doc) => {
    if (id !== LIVE_DOCUMENT_ID) return;
    const errors = store.validate(id);
    if (errors.length > 0) {
      // The editor would render a broken email, so put back what it last sent and fail the tool call.
      store.load(JSON.parse(editorJson), LIVE_DOCUMENT_ID);
      throw new Error(`Edit rejected, it makes the document invalid: ${JSON.stringify(errors)}`);
    }
    editor?.send(JSON.stringify(doc));
  };

  return wss;
}
