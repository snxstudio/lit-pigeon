<p align="center">
  <img src="lit-pigeon.png" alt="Lit Pigeon" width="180" />
</p>

<h1 align="center">Lit Pigeon</h1>

<p align="center">
  <strong>Open-source, framework-agnostic, drag-and-drop email editor.</strong><br/>
  Build beautiful emails visually. Ship as HTML. No vendor lock-in.
</p>

<p align="center">
  <a href="https://lit-pigeon.wearesnx.studio/">Live Demo</a> &middot;
  <a href="https://lit-pigeon.wearesnx.studio/migrate-from-unlayer/">Migrate from Unlayer</a> &middot;
  <a href="#quick-start">Quick Start</a> &middot;
  <a href="#packages">Packages</a> &middot;
  <a href="#usage">Usage</a> &middot;
  <a href="#roadmap">Roadmap</a> &middot;
  <a href="#contributing">Contributing</a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-strict-3178C6.svg" alt="TypeScript" /></a>
  <a href="https://lit.dev"><img src="https://img.shields.io/badge/built%20with-Lit-324FFF.svg" alt="Built with Lit" /></a>
  <a href="https://pnpm.io"><img src="https://img.shields.io/badge/pnpm-workspace-F69220.svg" alt="pnpm" /></a>
</p>

<p align="center">
  <a href="https://lit-pigeon.wearesnx.studio/"><strong>▶ Try the live demo</strong></a>
  &middot;
  <a href="https://lit-pigeon.wearesnx.studio/lit-pigeon-explainer-30s.mp4">Watch the 30-second explainer</a> &middot;
  <a href="https://lit-pigeon.wearesnx.studio/lit-pigeon-intro-40s.mp4">Watch the 40-second intro</a> &middot;
  <a href="https://lit-pigeon.wearesnx.studio/lit-pigeon-demo-45s.mp4">Watch the 45-second product demo</a>
</p>

<p align="center">
  <a href="https://lit-pigeon.wearesnx.studio/lit-pigeon-explainer-30s.mp4"><img src="docs/media/lit-pigeon-explainer-30s.gif" alt="30-second explainer: what Lit Pigeon is, why it exists, how to use it, and how it compares with Templatical, GrapesJS, Easy Email and Unlayer" width="800" /></a>
</p>

---

## Documentation

The **[developer guide](./docs/guide/README.md)** covers embedding the editor
in a production application. Every code example in it is typechecked and
tested against the packages in this repository.

- [Getting started](./docs/guide/getting-started.md): web component, React, Vue, Svelte and Angular
- [Angular](./docs/guide/angular.md): build settings, bundle budgets, change detection, Material dialogs and tabs
- [Load and save](./docs/guide/load-and-save.md) · [Images and uploads](./docs/guide/images-and-uploads.md) · [Merge tags and personalisation](./docs/guide/merge-tags-and-personalisation.md)
- [Configuration](./docs/guide/configuration.md) · [Events and API](./docs/guide/events-and-api.md) · [Theming and customisation](./docs/guide/theming-and-customisation.md) · [Custom blocks](./docs/guide/custom-blocks.md)
- [Server-side rendering, REST and lint](./docs/guide/server-side.md) · [Security](./docs/guide/security.md) · [Troubleshooting](./docs/guide/troubleshooting.md)
- Migrating from [Unlayer](./docs/guide/migrating-from-unlayer.md) or [GrapesJS](./docs/guide/migrating-from-grapesjs.md)

---

## Why Lit Pigeon?

Few drag-and-drop email editors are open source, self-hosted and framework-agnostic. The current landscape:

| Tool | Problem |
|---|---|
| **Unlayer** | "Open source" wrapper loads a proprietary editor from a CDN; advanced features (custom JS/tools) are on paid plans |
| **GrapesJS** | General web builder, not email-specific; email output needs the MJML plugin, which adds ~1.3 MB |
| **Templatical** | The closest alternative: MIT and framework-agnostic, with a larger bundle to load |
| **MJML / React Email / Maizzle** | Code-only. Not visual editors |
| **Mosaico** | Legacy Knockout.js, GPL, essentially abandoned |
| **Stripo, Chamaileon, Beefree** | Proprietary, vendor lock-in |

**Lit Pigeon** fills this gap: a fully open-source (MIT), framework-agnostic, high-performance email editor that works in React, Vue, Angular, Svelte, and vanilla JS with a single codebase.

Measured bundle sizes and a sourced feature matrix are in [docs/comparison.md](docs/comparison.md).

### Design Principles

- **Zero lock-in** -- Your email data is a plain JSON document. Export to HTML anytime.
- **Framework-agnostic** -- Built with Lit Web Components. Works everywhere custom elements work.
- **Lean footprint** -- ~7 kB gzipped document core; ~48 kB gzipped editor UI (excluding Lit). The TipTap rich-text engine (~140 kB gz) lazy-loads on first text edit. The live demo's initial JS is ~69 kB gzipped all-in — a fraction of the 250–300 kB typical for embeddable builders.
- **Extensible** -- Plugin system inspired by ProseMirror. Add custom blocks, commands, and behaviors.
- **Email-first** -- Every decision optimized for email rendering, not generic web pages.

---

## Email-client compatibility (verification in progress)

The four built-in starter templates compile to email-safe HTML via
`@lit-pigeon/ssr` (MJML-compiled, table-based, with Outlook VML/`mso`
workarounds) — the same output you get from `Export to HTML`. Client-by-client
screenshot verification is in progress; the matrix below tracks capture status.
(✅ verified · ⬜ pending capture)

| Template | Gmail (web) | Apple Mail | Outlook 2016 (Win) | Outlook.com | iOS Mail |
|---|:---:|:---:|:---:|:---:|:---:|
| Welcome | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ |
| Newsletter | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ |
| Transactional | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ |
| Promo / Sale | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ |

<!-- Screenshot strip — uncomment once PNGs are captured into docs/email-proof/ (see docs/email-proof/README.md).
| Welcome | Newsletter | Transactional | Promo |
|---|---|---|---|
| ![Welcome template in Gmail](docs/email-proof/welcome-gmail.png) | ![Newsletter template in Apple Mail](docs/email-proof/newsletter-apple-mail.png) | ![Transactional template in Outlook 2016](docs/email-proof/transactional-outlook.png) | ![Promo template in iOS Mail](docs/email-proof/promo-ios.png) |
-->

> Client screenshots are being captured with [Litmus](https://litmus.com) / [Email on Acid](https://www.emailonacid.com); this table will fill in as they land. To reproduce the source HTML locally today: `node packages/ssr/render-starters.mjs ./out` after a `pnpm build` (writes one `.html` per starter).

---

## Packages

| Package | Description | Size (gz) |
|---|---|---|
| [`@lit-pigeon/core`](./packages/core) | Pure TypeScript engine — document schema, state management, commands, undo/redo, plugin system | ~7 kB |
| [`@lit-pigeon/editor`](./packages/editor) | Lit Web Components UI — canvas, palette, properties panels, toolbar, drag-and-drop, layers, merge tags, keyboard shortcuts | ~48 kB (+ ~140 kB rich-text chunk, lazy-loaded on first text edit) |
| [`@lit-pigeon/renderer-mjml`](./packages/renderer-mjml) | MJML-based HTML renderer — converts documents to email-safe HTML | ~2.6 kB + mjml |
| [`@lit-pigeon/parser-mjml`](./packages/parser-mjml) | MJML → JSON document parser — import existing MJML into the editor | ~2.9 kB |
| [`@lit-pigeon/import-unlayer`](./packages/import-unlayer) | Unlayer design-JSON → `PigeonDocument` importer — migrate off Unlayer without rebuilding your templates | ~3.5 kB |
| [`@lit-pigeon/react`](./packages/react) | React wrapper via `@lit/react` | 0.5 kB |
| [`@lit-pigeon/angular`](./packages/angular) | Angular component wrapper | ~1 kB |
| [`@lit-pigeon/vue`](./packages/vue) | Vue 3 component wrapper | ~1 kB |
| [`@lit-pigeon/svelte`](./packages/svelte) | Svelte 4/5 component wrapper | ~1 kB |
| [`@lit-pigeon/mcp-server`](./packages/mcp-server) | Model Context Protocol server — exposes authoring + rendering as MCP tools for AI clients (Cursor, Windsurf, etc.) | Node.js |
| [`@lit-pigeon/figma-import`](./packages/figma-import) | Convert a Figma frame into a `PigeonDocument` via the Figma REST API | Node.js |
| [`@lit-pigeon/ssr`](./packages/ssr) | Server-side rendering API — render, parse, validate, and merge-tag-substitute documents from Node (transactional pipelines) | ~0.7 kB |
| [`@lit-pigeon/rest`](./packages/rest) | Framework-agnostic Node REST adapter — render/parse/validate over HTTP, ships a `lit-pigeon-rest` CLI binary | ~1.6 kB |
| [`@lit-pigeon/thumbnail`](./packages/thumbnail) | Optional preview-image rasteriser — screenshots a rendered document in a headless browser to fill `Template.thumbnail` | ~1.3 kB + optional `playwright-core` |
| [`@lit-pigeon/blocks`](./packages/blocks) | Optional standard block catalog — video, countdown, accordion, table, carousel — shipped as plugin `BlockDefinition`s | ~2 kB |
| [`@lit-pigeon/lint`](./packages/lint) | Pre-flight QA — alt text, contrast, link, merge-tag, spam-score, image-weight, link-reachability rules. Sync + async; exposed as REST endpoints | ~2 kB |

Sizes are measured by `pnpm size` and enforced in CI via [size-limit](https://github.com/ai/size-limit), excluding peer dependencies. See [`.size-limit.json`](./.size-limit.json) for the budgets.

---

## Quick Start

### Prerequisites

- Node.js >= 18
- pnpm >= 9

### Install

```bash
git clone https://github.com/snxstudio/lit-pigeon.git
cd lit-pigeon
pnpm install
pnpm build
```

### Run the Playground

```bash
pnpm --filter @lit-pigeon/playground dev
```

Open http://localhost:5173 to see the editor in action.

### Run Tests

```bash
pnpm test
```

---

## Usage

### Vanilla JS / Web Components

```html
<script type="module">
  import '@lit-pigeon/editor';
</script>

<pigeon-editor id="editor"></pigeon-editor>

<script>
  const editor = document.querySelector('#editor');

  editor.addEventListener('pigeon:change', (e) => {
    console.log('Document:', e.detail.document);
  });

  editor.addEventListener('pigeon:ready', () => {
    console.log('Editor ready');
  });
</script>
```

### React

```bash
npm install @lit-pigeon/react
```

```jsx
import { PigeonEditor } from '@lit-pigeon/react';

function App() {
  return (
    <PigeonEditor
      onChange={(e) => console.log(e.detail.document)}
      onReady={() => console.log('Ready')}
    />
  );
}
```

### Angular

```bash
npm install @lit-pigeon/angular
```

```typescript
import { Component } from '@angular/core';
import { PigeonEditorComponent } from '@lit-pigeon/angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PigeonEditorComponent],
  template: `
    <pigeon-editor-wrapper
      (pigeonChange)="onChange($event)"
      (pigeonReady)="onReady()"
    />
  `,
})
export class AppComponent {
  onChange(e: { document: unknown }) {
    console.log(e.document);
  }
  onReady() {
    console.log('Ready');
  }
}
```

### Vue

```vue
<template>
  <pigeon-editor @pigeon:change="onChange" />
</template>

<script setup>
import '@lit-pigeon/editor';

function onChange(e) {
  console.log(e.detail.document);
}
</script>
```

### Svelte

```svelte
<script lang="ts">
  import { PigeonEditor } from '@lit-pigeon/svelte';
  let doc;
  function handleChange(e) {
    doc = e.detail.document;
  }
</script>

<PigeonEditor document={doc} on:change={handleChange} on:ready={() => console.log('Ready')} />
```

### Export to HTML

```typescript
import { MjmlRenderer } from '@lit-pigeon/renderer-mjml';

const renderer = new MjmlRenderer();
const doc = editor.getDocument();
const { html } = await renderer.render(doc);
// html is email-client-safe with inline CSS
```

Browser bundles use `mjml-browser` without configuration; renderer 0.3.0 and
earlier need an alias, see
[Getting started](./docs/guide/getting-started.md#bundling-the-renderer-for-the-browser).

---

## Asset manager / image upload

The editor ships a built-in asset picker that handles file selection,
validation, progress, and four upload strategies. Configure it via the
`assetManager` key on the editor config.

### Config fields

| Field | Type | Notes |
|---|---|---|
| `enabled` | `boolean` | When `false`, the "Upload Image" button is hidden in the image-properties panel and the asset-manager modal refuses to render. URL paste still works. Default `true`. |
| `uploadHandler` | `(file: File) => Promise<string>` | Full-control escape hatch. Resolves to the URL stored on the image block. Wins over every other adapter when set. |
| `presignedUpload` | `{ getUploadParams: (file: File) => Promise<PresignedUploadParams> }` | Two-step upload: ask your backend for a signed URL, then `PUT`/`POST` directly to S3/R2/GCS/Azure/MinIO. |
| `uploadUrl` | `string` | Simple REST endpoint. The editor `POST`s `multipart/form-data` and expects `{ url \| src \| location }` in the JSON response. |
| `uploadHeaders` | `Record<string, string>` | Sent with the `uploadUrl` `POST`. |
| `acceptedTypes` | `string[]` | MIME allowlist. Default: jpeg/png/gif/webp/svg+xml. |
| `maxFileSize` | `number` | Bytes. Default: 5 MB. |

Adapter precedence (first one set wins): `uploadHandler` > `presignedUpload` > `uploadUrl` > base64 data-URL fallback.

### Recipes

**1. URL only — no upload UI**

```typescript
editor.config = { assetManager: { enabled: false } };
```

**2. Simple REST endpoint**

```typescript
editor.config = {
  assetManager: {
    uploadUrl: '/api/uploads',
    uploadHeaders: { Authorization: `Bearer ${token}` },
  },
};
// Server returns: { "url": "https://cdn.example.com/abc.png" }
```

**3. Custom handler (full control)**

```typescript
editor.config = {
  assetManager: {
    uploadHandler: async (file) => {
      const url = await myUploader.upload(file);
      return url;
    },
  },
};
```

**4. S3 presigned PUT**

```typescript
editor.config = {
  assetManager: {
    presignedUpload: {
      getUploadParams: async (file) => {
        const res = await fetch('/api/sign', {
          method: 'POST',
          body: JSON.stringify({ name: file.name, type: file.type }),
        });
        const { uploadUrl, publicUrl } = await res.json();
        return { uploadUrl, publicUrl }; // PUT is the default method
      },
    },
  },
};
```

**5. S3 POST presigned-post**

```typescript
editor.config = {
  assetManager: {
    presignedUpload: {
      getUploadParams: async (file) => {
        const res = await fetch('/api/sign-post', {
          method: 'POST',
          body: JSON.stringify({ name: file.name, type: file.type }),
        });
        const { url, fields, publicUrl } = await res.json();
        return {
          uploadUrl: url,
          publicUrl,
          method: 'POST',
          fields, // key, policy, x-amz-signature, etc.
        };
      },
    },
  },
};
```

---

## AI authoring specification

Lit Pigeon publishes a versioned **AI authoring specification** at
[`docs/ai-spec/`](./docs/ai-spec/) — a JSON Schema, prompting guide, and
example documents that let any AI tool (LLMs via JSON output, MCP-compatible
clients, custom agents) author Lit Pigeon emails as JSON. The spec is the
canonical contract. [`@lit-pigeon/mcp-server`](./packages/mcp-server) is the
runtime implementation: plug it into Cursor, Windsurf, or any MCP client
and ask the model to build emails for you. [`@lit-pigeon/figma-import`](./packages/figma-import)
converts a Figma frame into the same `PigeonDocument` shape, and the MCP
server exposes it as the `import_figma_frame` tool — turning "build me an
email from this Figma design" into one prompt.

```bash
docs/ai-spec/
├── README.md                          # Overview + how to consume the spec
├── lit-pigeon-ai-spec.schema.json     # Machine-readable JSON Schema (2020-12)
├── prompting-guide.md                 # System-prompt template + invariants
└── examples/
    ├── welcome-email.json
    └── promo-email.json
```

---

## Custom block plugin API

Lit Pigeon ships a ProseMirror-inspired plugin system since v0.1. The
**Custom Block Plugin API guide** at [`docs/plugins/`](./docs/plugins/) walks
through registering custom block types, defining commands, and using the
`PigeonPlugin` lifecycle (`init` / `apply` / `onStateChange`) — with a full
"Quote" block example. Canvas, properties-panel, and renderer dispatch all
resolve custom blocks through the registry, so a registered block type works
end-to-end (editor → MJML → HTML) without patching internals.

---

## Architecture

```
User Action --> Command Dispatch --> Transaction --> EditorState update --> UI re-render
                                                         |
                                                   History stack (undo/redo)
                                                         |
                                                   Renderer (JSON --> MJML --> HTML)
```

**Document model** -- A plain JSON tree:

```
PigeonDocument
  +-- metadata (name, previewText, timestamps)
  +-- body
       +-- attributes (width, backgroundColor, fontFamily)
       +-- rows[]
            +-- columns[]
                 +-- blocks[] (text, image, button, divider, spacer, social, html, hero, navbar)
```

**State management** -- Immutable state via Immer. Every change produces a `Transaction` with invertible `Step` objects, enabling reliable undo/redo.

**Plugin system** -- ProseMirror-inspired. Plugins can provide custom blocks, commands, and state management hooks.

---

## Block Types

| Block | Description |
|---|---|
| **Text** | Rich text with HTML content |
| **Image** | Responsive images with alignment and border radius |
| **Button** | CTA buttons with full styling control |
| **Divider** | Horizontal rules with style options |
| **Spacer** | Vertical spacing |
| **Social** | Social media icon links (Facebook, Twitter, Instagram, LinkedIn, YouTube, TikTok) |
| **HTML** | Raw HTML for custom content |
| **Hero** | Background image with overlaid content (`mj-hero`) |
| **Navbar** | Navigation links, with an optional mobile menu |

More blocks (video, countdown, accordion, table, carousel) are available from
[`@lit-pigeon/blocks`](./packages/blocks), and you can add your own; see
[Custom blocks](./docs/guide/custom-blocks.md).

---

## Roadmap

### v0.1 -- Foundation
- [x] Core engine with document schema and validation
- [x] Immutable EditorState + Transaction system
- [x] Command system (insert, delete, move, update, duplicate blocks/rows, column add/remove/resize)
- [x] Undo/redo via history plugin
- [x] Plugin registry
- [x] Lit Web Components editor UI
- [x] Drag-and-drop from palette to canvas (and reorder blocks within columns)
- [x] Property panels for text, image, button, hero, navbar, row, and body
- [x] MJML renderer for email-safe HTML export
- [x] MJML parser for importing existing email templates (`@lit-pigeon/parser-mjml`)
- [x] React wrapper (`@lit-pigeon/react`)
- [x] Angular wrapper (`@lit-pigeon/angular`)
- [x] Asset manager and merge-tag picker components (available as standalone, default wiring in v0.2)
- [x] Playground app + landing page

### v0.2 -- Rich Editing & UX

> **Breaking change (pre-1.0):** `ButtonBlock.values.text: string` has been
> renamed to `ButtonBlock.values.content: string` and now stores HTML
> (e.g. `<p>Click me</p>`). The MJML renderer strips the wrapping `<p>` so
> existing emails render identically, and the parser re-wraps plain inner
> text on read. There is no automatic migration helper — update stored
> documents by renaming the field and wrapping the value in `<p>...</p>`.

- [x] Inline rich text editing (TipTap/ProseMirror integration — double-click to edit text/hero/button blocks, bubble menu, sidebar Format panel, merge-tag chips, allowlist sanitiser)
- [x] Property panels for divider, spacer, social, and html blocks
- [x] Wire asset manager, merge-tag picker, and layers panel into the default editor shell
- [x] Image upload with configurable adapter (URL, base64, presigned PUT/POST, custom handler)
- [x] Copy/paste blocks (Cmd/Ctrl+C / Cmd/Ctrl+V on a selected block; in-memory clipboard)
- [x] Keyboard shortcuts (Cmd/Ctrl+Z undo, Shift+Cmd/Ctrl+Z or Ctrl+Y redo, Delete, Cmd/Ctrl+D duplicate, Cmd/Ctrl+C / Cmd/Ctrl+V copy/paste, Escape deselect, ArrowUp/Down navigate blocks/rows)
- [x] Arrow-key row navigation
- [x] Row reordering via drag within canvas

### AI Integration (cross-cutting, shipped)

A separate track that any AI tool — Cursor, Windsurf, custom agents, raw LLM prompting — can target to author and import Lit Pigeon emails.

- [x] AI authoring specification 1.0 — JSON Schema + prompting guide + example documents at [`docs/ai-spec/`](./docs/ai-spec/)
- [x] `@lit-pigeon/mcp-server` — Model Context Protocol stdio server exposing 27 tools (create/list/get/validate document, set body attribute, set metadata, list block types, add row, add/update/delete block, render to MJML/HTML, import Figma frame, list/load/save/delete template, list/get/save/delete brand kit, list/get/save/delete asset, list asset folders)
- [x] `@lit-pigeon/figma-import` — Figma frame → `PigeonDocument` via the Figma REST API; standalone library + `import_figma_frame` MCP tool

### v0.3 -- Templates & Theming
- [x] Template system with save/load (`TemplateStorage` + `InMemoryTemplateStorage` in `@lit-pigeon/core`; `list_templates`/`load_template`/`save_template`/`delete_template` MCP tools)
- [x] Pre-built email templates (welcome, newsletter, transactional, promo) — `getStarterTemplates()` from `@lit-pigeon/core`
- [x] Editor toolbar UI for templates (Save as / Open buttons — `<pigeon-template-picker>` lazy-loaded modal)
- [x] File-system-backed `TemplateStorage` (`FsTemplateStorage` in `@lit-pigeon/mcp-server`; persists to `~/.lit-pigeon/templates/` by default, overridable via `$LIT_PIGEON_TEMPLATES_DIR`)
- [x] Dark theme (`<pigeon-editor theme="dark|auto">`; shadcn-style token system in `packages/editor/src/themes/tokens.ts`)
- [x] Theme customization API (override `--pigeon-*` tokens via CSS or the `themeOverrides` map — see [`docs/theming/`](./docs/theming/))
- [x] `::part()` CSS selectors for deep customization (toolbar/palette/canvas/properties regions plus `canvas-area`, `panel`, `palette-tab`, `palette-item`, `toolbar-button[-*]`)

### v0.4 -- Advanced Features
- [x] Conditional content / dynamic variables — row-level display conditions exported as `{{#if …}} … {{/if}}` via `<mj-raw>` (set on `RowNode.attributes.condition`; round-trips through the MJML parser); merge-tag variables (`{{firstName}}`) shipped in v0.2
- [x] Mobile-responsive preview baked into the main canvas (desktop/tablet/mobile device-frame presets in `<pigeon-canvas>`, wired to the toolbar device toggle)
- [x] Outlook (mso) and dark-mode rendering workarounds (heading-margin reset, color-scheme metas, `[if mso]` CSS conditional — opt-out via `RenderOptions.outlookWorkarounds: false`)
- [ ] Email-client compatibility matrix (Gmail, Outlook, Apple Mail rendering tests)
- [ ] Collaborative editing (CRDT-based)
- [x] Custom block plugin API — [`docs/plugins/README.md`](./docs/plugins/README.md); fully end-to-end via the registry: canvas (`BlockDefinition.renderCanvas`), MJML export (`renderMjml`), and an editable property panel (`propertySchema`); `createBlock` widened to construct registry types
- [x] Accessibility audit (WCAG 2.1 AA) — initial pass: ARIA roles/labels, keyboard-operable palette, dialog semantics + Escape + focus trap/restore, visible focus rings, landmark regions, AA-contrast tokens (not yet verified with automated tooling)

### v0.5 -- Framework Wrappers & Ecosystem
- [x] Vue wrapper (`@lit-pigeon/vue` — 712 B gz)
- [x] Svelte wrapper (`@lit-pigeon/svelte` — 1.09 kB gz)
- [x] Server-side rendering API (`@lit-pigeon/ssr` — 764 B gz; render/parse/validate + merge-tag substitution, no DOM deps)
- [x] REST API adapter for headless usage (`@lit-pigeon/rest` — 1.58 kB gz; `createHandler` for express/fastify/connect, `createServer` for stand-alone, ships `lit-pigeon-rest` CLI)
- [x] Figma-to-email import — `@lit-pigeon/figma-import` (see [AI Integration](#ai-integration-cross-cutting-shipped))
- [x] Hero block detection in Figma importer (image + overlay-text heuristic, in `@lit-pigeon/figma-import/converters/hero.ts`)
- [x] Standard block catalog — `@lit-pigeon/blocks` (video, countdown, accordion, table, carousel shipped as plugin `BlockDefinition`s)
- [x] Pre-flight QA linter — `@lit-pigeon/lint` (alt-text, contrast, link, merge-tag, spam-score, image-weight, link-reachability; sync + async, also exposed as REST endpoints)
- [x] Unlayer design-JSON importer — `@lit-pigeon/import-unlayer` (3.46 kB gz; `unlayerToDocument(design)` returns the document plus a warning per setting that could not be carried across)
- [ ] `import_figma_frame` live-sandbox smoke test in CI

### Known gaps (surfaced during plugin-API docs work)
- ~~Closed `switch` dispatch in `pigeon-column.ts`, `pigeon-properties.ts`, and `document-to-mjml.ts`.~~ **Closed.** All three now fall back to the block registry: canvas via `BlockDefinition.renderCanvas` (or a labelled, selectable placeholder), MJML via `renderMjml` (or an explanatory comment), and the properties panel via a declarative `propertySchema` (text/textarea/number/color/checkbox/select).
- ~~`createBlock(type)` typed only against the built-in `BlockType` union.~~ **Closed.** `createBlock` now has a `(type: string, …) => AnyBlock` overload that falls back to the registry's `defaultValues` (wired without a `defaults ↔ registry` import cycle via an injected resolver).
- `ContentBlock` remains a `type` union rather than an interface map, so consumers still widen with `AppBlock = ContentBlock | CustomBlock` rather than declaration-merging new kinds. An interface-map shape is a possible v1.0 (breaking) change.
- Property-panel CSS is shared via `panel-styles.ts` across all 12 property panels — each composes the common field/label/input/select/textarea rules and keeps only its panel-specific styles alongside. This was a maintainability win, **not** a size one — gzip already dedupes the repeated CSS, so the editor's size budget reflects genuine feature growth (tokens, device frame, parts, custom panel), not duplication.

### v0.6 -- Competitive parity (gap analysis 2026-09-23)

Ranked by adoption impact for a team choosing an embeddable email editor, against Unlayer, Beefree, Stripo, Topol, Chamaileon, GrapesJS, Easy Email, EmailBuilder.js, Maily, React Email and Templatical.

- [x] Canvas sanitisation for text, hero and button blocks ([#95](https://github.com/snxstudio/lit-pigeon/issues/95)) (security; preview and html blocks are already sandboxed)
- [ ] Proof of inbox rendering: fill the compatibility matrix with real screenshots ([#100](https://github.com/snxstudio/lit-pigeon/issues/100), [#9](https://github.com/snxstudio/lit-pigeon/issues/9), [#17](https://github.com/snxstudio/lit-pigeon/issues/17))
- [x] Block-level display conditions ([#26](https://github.com/snxstudio/lit-pigeon/issues/26)), then loops / repeat blocks with ESP syntax adapters ([#99](https://github.com/snxstudio/lit-pigeon/issues/99))
- [x] Hide on mobile / desktop per block and column ([#69](https://github.com/snxstudio/lit-pigeon/issues/69), [#25](https://github.com/snxstudio/lit-pigeon/issues/25))
- [x] Read-only mode and enforced row locking ([#66](https://github.com/snxstudio/lit-pigeon/issues/66), [#65](https://github.com/snxstudio/lit-pigeon/issues/65), [#31](https://github.com/snxstudio/lit-pigeon/issues/31))
- [x] Plain-text export ([#67](https://github.com/snxstudio/lit-pigeon/issues/67))
- [x] Faithful MJML defaults on import ([#96](https://github.com/snxstudio/lit-pigeon/issues/96)); keep comments and wrappers through inline edits ([#97](https://github.com/snxstudio/lit-pigeon/issues/97))
- [x] `/migrate-from-unlayer` playground page ([#70](https://github.com/snxstudio/lit-pigeon/issues/70))
- [x] Version history / autosave through a storage provider ([#30](https://github.com/snxstudio/lit-pigeon/issues/30))
- [x] UI locale files beyond English (i18n/RTL infrastructure shipped in ([#21](https://github.com/snxstudio/lit-pigeon/issues/21))) ([#98](https://github.com/snxstudio/lit-pigeon/issues/98))
- [x] Template gallery depth ([#29](https://github.com/snxstudio/lit-pigeon/issues/29))
- [ ] In-editor AI assistant with a bring-your-own endpoint ([#27](https://github.com/snxstudio/lit-pigeon/issues/27))
- [x] Size and feature benchmark page ([#101](https://github.com/snxstudio/lit-pigeon/issues/101))
- [ ] Thumbnail export ([#68](https://github.com/snxstudio/lit-pigeon/issues/68), [#32](https://github.com/snxstudio/lit-pigeon/issues/32))
- [ ] Comments, then real-time collaboration ([#18](https://github.com/snxstudio/lit-pigeon/issues/18))

### Future
- [ ] A/B testing block variants
- [ ] Analytics integration (open/click tracking placeholders)
- [ ] Image editor (crop / resize)
- [ ] Synced blocks (edit once, update everywhere)
- [ ] AMP for email ([#33](https://github.com/snxstudio/lit-pigeon/issues/33))

---

## Project Structure

```
lit-pigeon/
  packages/
    core/              # Pure TypeScript engine (0 runtime UI deps)
    editor/            # Lit Web Components UI
    renderer-mjml/     # JSON -> MJML -> HTML renderer
    parser-mjml/       # MJML -> JSON parser (import existing templates)
    import-unlayer/    # Unlayer design JSON -> PigeonDocument importer
    react/             # React wrapper via @lit/react
    angular/           # Angular component wrapper
    vue/               # Vue 3 component wrapper
    svelte/            # Svelte 4/5 component wrapper
    ssr/               # Server-side render/parse/validate (no DOM)
    rest/              # Framework-agnostic REST adapter + CLI
    mcp-server/        # Model Context Protocol server for AI clients
    figma-import/      # Figma frame -> PigeonDocument importer
    thumbnail/         # Optional preview-image rasteriser (headless browser)
    blocks/            # Optional standard block catalog (plugins)
    lint/              # Pre-flight QA rules (alt-text, contrast, ...)
  apps/
    playground/        # Development playground app + landing page
  package.json         # Workspace root
  pnpm-workspace.yaml
  turbo.json           # Turborepo build pipeline
  tsconfig.base.json   # Shared TypeScript config
  vitest.config.ts     # Test workspace config
```

---

## Contributing

We welcome contributions of all kinds! See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

### Quick contribution guide

1. **Fork** the repository
2. **Create a branch** -- `git checkout -b feat/my-feature`
3. **Make your changes** -- follow existing code style
4. **Test** -- `pnpm test`
5. **Commit** -- use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, etc.)
6. **Push** -- `git push origin feat/my-feature`
7. **Open a Pull Request**

### Good first issues

Look for issues labeled [`good first issue`](../../issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) -- these are curated for newcomers.

### Areas where help is needed

- Email-client testing and rendering fixes (screenshot verification across Gmail / Outlook / Apple Mail — [#9](../../issues/9))
- Playwright E2E coverage and Storybook for the editor ([#12](../../issues/12))
- Dockerfiles for self-hosting the REST server and MCP server ([#13](../../issues/13))
- REST persistence endpoints for templates and documents ([#14](../../issues/14))
- Growing the stock template gallery ([#29](../../issues/29))
- Accessibility audit (WCAG 2.1 AA — [#10](../../issues/10))
- Documentation and tutorials

---

## Development

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run playground in dev mode
pnpm --filter @lit-pigeon/playground dev

# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Lint
pnpm lint

# Format
pnpm format
```

---

## License

[MIT](LICENSE) -- free for personal and commercial use.

---

## Acknowledgements

Lit Pigeon draws inspiration from these excellent projects:

- [ProseMirror](https://prosemirror.net/) -- Transaction and command architecture
- [Lit](https://lit.dev/) -- Web Components foundation
- [MJML](https://mjml.io/) -- Email-safe HTML rendering
- [Immer](https://immerjs.github.io/immer/) -- Immutable state management
- [Unlayer](https://unlayer.com/) -- UX inspiration (we built the open-source alternative)

---

<p align="center">
  <sub>Built with fire by the open-source community.</sub>
</p>
