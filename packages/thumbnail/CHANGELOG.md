# @lit-pigeon/thumbnail

## 0.1.1

### Patch Changes

- Updated dependencies [6e8c479]
  - @lit-pigeon/core@0.5.0
  - @lit-pigeon/ssr@0.2.3

## 0.1.0

### Minor Changes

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
