# @lit-pigeon/mcp-server

Model Context Protocol server exposing Lit Pigeon email authoring + rendering as MCP tools. Plug it into any MCP-compatible client (Cursor, Windsurf, Codex, etc.) and ask the model to build emails for you.

This is the runtime implementation of the [AI authoring specification](../../docs/ai-spec/).

## Install

```bash
pnpm add @lit-pigeon/mcp-server
# or globally for direct `lit-pigeon-mcp` invocation
npm install -g @lit-pigeon/mcp-server
```

## Configure your client

Most MCP clients accept the same `mcpServers` block in their config file. The path varies by client — for example, Cursor reads `~/.cursor/mcp.json`, Windsurf reads `~/.codeium/windsurf/mcp_config.json`, and project-scoped configs typically live at `.mcp.json` in the workspace root.

```json
{
  "mcpServers": {
    "lit-pigeon": {
      "command": "npx",
      "args": ["-y", "@lit-pigeon/mcp-server"]
    }
  }
}
```

After restarting your client, ask: *"Use lit-pigeon to build a welcome email with a hero, an intro paragraph, and a Get-Started button to https://example.com."*

## Tools exposed

| Tool | Purpose |
|---|---|
| `create_document` | Make a new, empty `PigeonDocument`. Returns its id. |
| `list_documents` | Return ids, names, and updatedAt for every document in this session. |
| `get_document` | Return the full document JSON by id. |
| `validate_document` | Run `validateDocument()` and return any errors. |
| `set_document_metadata` | Patch `metadata.name` and/or `metadata.previewText`. |
| `set_body_attribute` | Update one of `width`, `backgroundColor`, `fontFamily`, `contentAlignment`. |
| `list_block_types` | Enumerate the supported block types. |
| `add_row` | Append a row with `columnCount` (1-4) or explicit `ratios` summing to 12. |
| `add_block` | Append a typed block (text/image/button/divider/spacer/social/html/hero/navbar) to a column, with partial `values` overrides. |
| `update_block` | Patch a block's `values`. Reverts on validation failure. |
| `delete_block` | Remove a block. |
| `render_to_mjml` | Serialize to MJML. |
| `render_to_html` | Render to email-client-safe HTML (with inline CSS). Returns `{ html, errors }`. |
| `import_figma_frame` | Fetch a Figma frame via the REST API, convert to a `PigeonDocument`, and load it into the store. Returns `{ documentId, warnings }`. |
| `list_templates` | List the four starter templates (welcome / newsletter / transactional / promo) and any saved templates. |
| `load_template` | Hydrate a template into the document store. Returns the new `documentId`. |
| `save_template` | Snapshot the current document as a reusable template (kebab-case `templateId`). |
| `delete_template` | Remove a template by id. |
| `list_brand_kits` | List saved brand kits (colors / fonts / logos). |
| `get_brand_kit` | Return one brand kit by id. |
| `save_brand_kit` | Create or update a brand kit. |
| `delete_brand_kit` | Remove a brand kit by id. |
| `list_assets` | List asset metadata, filterable by `folder`, `tags`, and free-text `search`, with pagination. |
| `get_asset` | Return the metadata for one asset. |
| `save_asset` | Create or update an asset metadata record. |
| `delete_asset` | Remove one asset metadata record by id. Does not touch the underlying file. |
| `list_asset_folders` | List every folder path used across saved assets. |

Every document tool takes a `documentId` after `create_document`. The id is opaque — keep it around for the rest of the conversation.

## Workflow example

```text
User:  Build me a welcome email for "Lumen App". One hero, one paragraph, one CTA button to https://lumen.app/start.

Model: [calls create_document { name: "Welcome to Lumen" }]
       [calls add_row { columnCount: 1 }]
       [calls add_block { blockType: "hero", values: { content: "<h1>Welcome to Lumen</h1>", backgroundUrl: "...", height: 280, ... } }]
       [calls add_row { columnCount: 1 }]
       [calls add_block { blockType: "text", values: { content: "<p>Thanks for joining ...</p>" } }]
       [calls add_row { columnCount: 1 }]
       [calls add_block { blockType: "button", values: { content: "<p>Get started</p>", href: "https://lumen.app/start" } }]
       [calls render_to_html { documentId }]
       Returns the HTML to the user.
```

## Programmatic embedding

You can also embed the server in your own Node process — e.g. behind an HTTP endpoint with the SSE transport:

```ts
import { buildServer } from '@lit-pigeon/mcp-server';
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse.js';

const { server } = buildServer();
const transport = new SSEServerTransport('/mcp', responseWriter);
await server.connect(transport);
```

`buildServer(options)` accepts `store` (a `DocumentStore`), `templateStorage`, `brandKitStorage` and `assetStorage` (any implementation of the `@lit-pigeon/core` storage interfaces; in-memory by default), and `name`/`version` for the MCP handshake. Filesystem implementations are exported: `FsTemplateStorage`, `FsBrandKitStorage`, `FsAssetStorage` and `FsRowLibraryStorage`.

## Editing the email open in a browser

By default the tools work on documents held in the server's memory. The live editor bridge lets the same tools edit the email a person has open in `<pigeon-editor>`, so they watch the agent's changes arrive and can undo them.

1. Start the server with a token of your choosing. The bridge only listens when the token is set.

   ```json
   {
     "mcpServers": {
       "lit-pigeon": {
         "command": "npx",
         "args": ["-y", "@lit-pigeon/mcp-server"],
         "env": { "LIT_PIGEON_BRIDGE_TOKEN": "a-long-random-string" }
       }
     }
   }
   ```

2. Connect the editor from your page:

   ```ts
   import { connectMcpBridge } from '@lit-pigeon/mcp-server/browser';

   const editor = document.querySelector('pigeon-editor');
   const disconnect = connectMcpBridge(editor, 'ws://127.0.0.1:7331/?token=a-long-random-string');
   ```

3. The open email now appears in `list_documents` with the id `live`. Pass `documentId: "live"` to any document tool.

How it behaves:

- The bridge listens on `127.0.0.1` only, on port 7331 or `LIT_PIGEON_BRIDGE_PORT`, and refuses a connection without the token. It is meant for a developer's own machine, not for a deployed server.
- Each agent edit reaches the editor as one undoable step. Edits the person makes reach the server, so `get_document` and the render tools always see what is on screen.
- An edit that would make the document invalid is rejected and the tool call returns an error. A readonly editor ignores agent edits.
- If the person and the agent edit at the same moment, the agent's version wins; the person can undo to get theirs back.
- One editor is connected at a time; a second one takes over from the first. When the editor disconnects, `live` is removed.
- The editor needs `@lit-pigeon/editor` 0.5.0 or later, which adds `applyDocument()`.

## Persistence

The `lit-pigeon-mcp` command persists saved templates, brand kits and asset records to `~/.lit-pigeon/templates`, `~/.lit-pigeon/brand-kits` and `~/.lit-pigeon/assets`. Override the directories with `LIT_PIGEON_TEMPLATES_DIR`, `LIT_PIGEON_BRAND_KITS_DIR` and `LIT_PIGEON_ASSETS_DIR`. Documents created with `create_document` live in memory for the session.

## Figma import (live)

```text
User: Use lit-pigeon to import this Figma frame as an email — file key
      abcd1234, frame id 12:34. Token: figd_…
Model: [calls import_figma_frame { fileKey, frameId, accessToken }]
       [calls render_to_html { documentId }]
       …returns the rendered HTML.
```

The tool fetches the Figma file via the REST API, converts the frame to a
`PigeonDocument`, and loads it into the same store as `create_document` —
follow it with `update_block`, `render_to_html`, etc. See
[`@lit-pigeon/figma-import`](../figma-import/) for the conversion heuristics.

## License

MIT
