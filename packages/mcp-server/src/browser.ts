import type { PigeonDocument } from '@lit-pigeon/core';

interface BridgeEditor extends EventTarget {
  getDocument(): PigeonDocument;
  applyDocument(doc: PigeonDocument): void;
}

/**
 * Connects a `<pigeon-editor>` to a `lit-pigeon-mcp` server started with
 * `LIT_PIGEON_BRIDGE_TOKEN`, so an agent's tools edit the email on screen.
 * `url` is `ws://127.0.0.1:<port>/?token=<token>`. Returns a disconnect function.
 */
export function connectMcpBridge(editor: BridgeEditor, url: string): () => void {
  const socket = new WebSocket(url);
  let sent: PigeonDocument | undefined;

  const send = () => {
    const doc = editor.getDocument();
    // pigeon:change also fires for selection changes, which leave the document object as it was.
    if (doc === sent || socket.readyState !== WebSocket.OPEN) return;
    sent = doc;
    socket.send(JSON.stringify(doc));
  };

  socket.addEventListener('open', send);
  socket.addEventListener('message', (event) => {
    editor.applyDocument(JSON.parse(String(event.data)));
    // A readonly editor ignores the edit; sending its document back keeps the server showing what is on screen.
    sent = undefined;
    send();
  });
  editor.addEventListener('pigeon:change', send);

  return () => {
    editor.removeEventListener('pigeon:change', send);
    socket.close();
  };
}
