---
'@lit-pigeon/editor': patch
'@lit-pigeon/vue': patch
---

Keep the editor's layout intact whatever `display` the page sets on `<pigeon-editor>`.

The toolbar-over-body column was laid out by the host element's own `display: flex`, so a page rule such as `pigeon-editor { display: block }`, which the guides themselves used, replaced it and the palette and canvas could no longer scroll. The layout now lives on an inner element and holds with `block`, `flex`, `grid` and their inline forms. The guides and READMEs no longer set `display: block` on the editor.
