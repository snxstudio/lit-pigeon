---
'@lit-pigeon/renderer-mjml': patch
---

Browser bundles now resolve `mjml-browser` on their own. The package maps `mjml` to `mjml-browser` through the `browser` field in `package.json` and depends on `mjml-browser` directly, so the `mjml` override or bundler alias is no longer needed and a build contains one copy of MJML. Node.js keeps using `mjml`. An existing override or alias keeps working and can be removed.
