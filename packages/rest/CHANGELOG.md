# @lit-pigeon/rest

## 0.2.1

### Patch Changes

- Updated dependencies [6e8c479]
  - @lit-pigeon/core@0.5.0
  - @lit-pigeon/lint@0.1.7
  - @lit-pigeon/ssr@0.2.3

## 0.2.0

### Minor Changes

- 11e5465: Add plain-text export for the `text/plain` alternative part. `documentToPlainText(doc)` in `@lit-pigeon/renderer-mjml` renders headings and paragraphs, lists, links as `text (url)`, buttons as `label: url`, images as their alt text and dividers as a rule, and keeps merge tags and row conditions verbatim. `@lit-pigeon/ssr` adds `renderDocumentToText(doc, { mergeTags })`, `@lit-pigeon/rest` adds `POST /render/text`, and the editor (and the Angular wrapper) gain a `documentToPlainText` property and `exportPlainText()`.
- f5a7c64: Add `@lit-pigeon/thumbnail`, which rasterises a document to the preview image `Template.thumbnail` has always accepted but nothing produced. It renders through the normal SSR pipeline and screenshots the result in a headless browser, so the thumbnail matches the email rather than the editor canvas. `playwright-core` is an optional peer dependency and the browser is injectable, so nothing is downloaded at install and the package never reaches the browser bundle. Every call runs under a hard time budget that closes the browser even when a page hangs.

  `@lit-pigeon/rest` gains `POST /render/thumbnail`, enabled by passing `thumbnailRenderer` to `createHandler`/`createServer` and answering 503 when unconfigured — the same shape the brand-kit and asset routes already use. It rejects a `timeoutMs` above 60000, as it does an oversized `width`, `height` or `deviceScaleFactor`.

  The page a thumbnail is rendered in has JavaScript turned off and may only request `data:` URLs and `http(s)` URLs whose host resolves to public addresses. Loopback, private, link-local and unique-local addresses, `localhost`, other schemes and frame navigations are blocked, and each redirect hop is checked, so a document cannot make the server fetch internal or cloud-metadata URLs.

### Patch Changes

- Updated dependencies [c9b2881]
- Updated dependencies [c532903]
- Updated dependencies [9d63a2a]
- Updated dependencies [e2f6771]
- Updated dependencies [cb51c66]
- Updated dependencies [dbe6173]
- Updated dependencies [33a9939]
- Updated dependencies [ee2d70d]
- Updated dependencies [a8b808c]
- Updated dependencies [11e5465]
- Updated dependencies [6c35111]
- Updated dependencies [519cec3]
- Updated dependencies [e0b4b49]
- Updated dependencies [3448501]
  - @lit-pigeon/core@0.4.0
  - @lit-pigeon/ssr@0.2.0
  - @lit-pigeon/lint@0.1.6

## 0.1.5

### Patch Changes

- 697fc07: Packaging hygiene: every package now ships a `LICENSE` file and a `README` in
  its npm tarball (10 packages previously had no README on the registry), and
  declares `homepage`, `bugs`, `author`, and `keywords`. No API changes. Also
  corrects a stale repo link in the Svelte package README.
- Updated dependencies [697fc07]
  - @lit-pigeon/core@0.3.1
  - @lit-pigeon/ssr@0.1.5
  - @lit-pigeon/lint@0.1.5

## 0.1.4

### Patch Changes

- Updated dependencies [d2cbd91]
  - @lit-pigeon/core@0.3.0
  - @lit-pigeon/lint@0.1.4
  - @lit-pigeon/ssr@0.1.4

## 0.1.3

### Patch Changes

- Updated dependencies [a44ddbb]
- Updated dependencies [a44ddbb]
- Updated dependencies [a44ddbb]
  - @lit-pigeon/core@0.2.0
  - @lit-pigeon/lint@0.1.3
  - @lit-pigeon/ssr@0.1.3

## 0.1.2

### Patch Changes

- Verify the automated CI publishing pipeline: this patch release is published
  by the Release workflow using the LIT_PIGEON_NPM_TOKEN secret with npm
  provenance, confirming end-to-end automation.
- Updated dependencies
  - @lit-pigeon/core@0.1.2
  - @lit-pigeon/lint@0.1.2
  - @lit-pigeon/ssr@0.1.2

## 0.1.1

### Patch Changes

- Republish all packages at 0.1.1.

  The initial 0.1.0 release was left unusable: five packages (core, editor,
  angular, parser-mjml, renderer-mjml) were published and then unpublished —
  permanently burning the 0.1.0 version number — which broke the other nine
  packages that depend on `@lit-pigeon/core`. This release republishes all
  packages at a clean, fully-installable 0.1.1 and switches internal
  dependencies to `workspace:^` so they publish as caret ranges.

- Updated dependencies
  - @lit-pigeon/core@0.1.1
  - @lit-pigeon/lint@0.1.1
  - @lit-pigeon/ssr@0.1.1
