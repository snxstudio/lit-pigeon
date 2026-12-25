---
"@lit-pigeon/editor": patch
---

Keyboard shortcuts no longer change the document behind an open preview, template picker or image library. The template picker and image library open again after being cancelled, and the hero block no longer offers uploads when they are disabled. `loadDocument()` works when `config.doc` is set, and keeps undo when `config.plugins` was replaced.
