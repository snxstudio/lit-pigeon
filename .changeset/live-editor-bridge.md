---
"@lit-pigeon/mcp-server": minor
"@lit-pigeon/editor": minor
---

Let an AI agent edit the email open in the browser. Start `lit-pigeon-mcp` with `LIT_PIGEON_BRIDGE_TOKEN` and call `connectMcpBridge(editor, url)` from `@lit-pigeon/mcp-server/browser`: the open email appears to the MCP tools as the document `live`, and each tool edit shows up on the canvas as one undoable step. The editor gains `applyDocument(doc)`, which replaces the document without clearing undo history.
