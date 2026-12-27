# @lit-pigeon/vue

## 0.2.4

### Patch Changes

- Updated dependencies [b3d0da3]
- Updated dependencies [eb33002]
- Updated dependencies [85b19ab]
- Updated dependencies [9e8ac76]
- Updated dependencies [b2e8332]
- Updated dependencies [3782698]
  - @lit-pigeon/editor@0.7.0

## 0.2.3

### Patch Changes

- Updated dependencies [53ca1e8]
- Updated dependencies [6e8c479]
  - @lit-pigeon/editor@0.6.0
  - @lit-pigeon/core@0.5.0

## 0.2.2

### Patch Changes

- Updated dependencies [4f4744f]
  - @lit-pigeon/editor@0.5.0

## 0.2.1

### Patch Changes

- 7922101: Keep the editor's layout intact whatever `display` the page sets on `<pigeon-editor>`.

  The toolbar-over-body column was laid out by the host element's own `display: flex`, so a page rule such as `pigeon-editor { display: block }`, which the guides themselves used, replaced it and the palette and canvas could no longer scroll. The layout now lives on an inner element and holds with `block`, `flex`, `grid` and their inline forms. The guides and READMEs no longer set `display: block` on the editor.

- Updated dependencies [7922101]
- Updated dependencies [b2e95a5]
- Updated dependencies [bed9ab9]
  - @lit-pigeon/editor@0.4.1

## 0.2.0

### Minor Changes

- 6c35111: Add a read-only mode and enforce `RowNode.locked`.

  - `<pigeon-editor readonly>` (reflected `readonly` property) renders the canvas without the palette, properties panel, row actions, drag handles, inline editing, undo/redo or templates. Every document change is dropped at the editor's central dispatch, so keyboard shortcuts and stray events can't edit either. Preview, export, device and fullscreen still work. The Vue, Svelte and Angular wrappers take a `readonly` prop/input, and the React wrapper forwards it as an element property.
  - A locked row can no longer be moved, duplicated, deleted, resized or restyled, and its blocks can't be added, edited, moved or removed. The core row, column and block commands now refuse those changes. In the editor, the row shows a "Locked" badge, keeps only "Save to library", has no block drag handles and does not open inline editing. Its properties panel is shown but disabled, with a note explaining why.

### Patch Changes

- Updated dependencies [c9b2881]
- Updated dependencies [c532903]
- Updated dependencies [9d63a2a]
- Updated dependencies [706526a]
- Updated dependencies [e2f6771]
- Updated dependencies [cb51c66]
- Updated dependencies [dbe6173]
- Updated dependencies [33a9939]
- Updated dependencies [59ea2d5]
- Updated dependencies [bc942fc]
- Updated dependencies [ee2d70d]
- Updated dependencies [d8062d1]
- Updated dependencies [a8b808c]
- Updated dependencies [11e5465]
- Updated dependencies [0616ae2]
- Updated dependencies [398452e]
- Updated dependencies [6c35111]
- Updated dependencies [519cec3]
- Updated dependencies [e0b4b49]
- Updated dependencies [3448501]
  - @lit-pigeon/core@0.4.0
  - @lit-pigeon/editor@0.4.0

## 0.1.5

### Patch Changes

- 697fc07: Packaging hygiene: every package now ships a `LICENSE` file and a `README` in
  its npm tarball (10 packages previously had no README on the registry), and
  declares `homepage`, `bugs`, `author`, and `keywords`. No API changes. Also
  corrects a stale repo link in the Svelte package README.
- Updated dependencies [697fc07]
  - @lit-pigeon/core@0.3.1
  - @lit-pigeon/editor@0.3.1

## 0.1.4

### Patch Changes

- Updated dependencies [d2cbd91]
  - @lit-pigeon/editor@0.3.0
  - @lit-pigeon/core@0.3.0

## 0.1.3

### Patch Changes

- Updated dependencies [a44ddbb]
- Updated dependencies [a44ddbb]
- Updated dependencies [a44ddbb]
- Updated dependencies [a44ddbb]
- Updated dependencies [a44ddbb]
- Updated dependencies [a44ddbb]
  - @lit-pigeon/editor@0.2.0
  - @lit-pigeon/core@0.2.0

## 0.1.2

### Patch Changes

- Verify the automated CI publishing pipeline: this patch release is published
  by the Release workflow using the LIT_PIGEON_NPM_TOKEN secret with npm
  provenance, confirming end-to-end automation.
- Updated dependencies
  - @lit-pigeon/core@0.1.2
  - @lit-pigeon/editor@0.1.2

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
  - @lit-pigeon/editor@0.1.1
