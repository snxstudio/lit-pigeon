---
"@lit-pigeon/renderer-mjml": minor
"@lit-pigeon/parser-mjml": minor
---

Move to MJML 5. MJML 4 depends on html-minifier, which has an unfixed regular-expression denial of service, and allows `mj-include` directory traversal; MJML 5 fixes both. `MjmlRenderer.render()` was already asynchronous, so its API does not change. If your app overrides `mjml` to `mjml-browser@^4`, remove the override: it holds the renderer on MJML 4.
