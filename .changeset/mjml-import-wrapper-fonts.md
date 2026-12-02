---
'@lit-pigeon/parser-mjml': minor
---

Keep `mj-wrapper` styling and `mj-font` when importing MJML. The padding and background of an `mj-wrapper` (colour, image, sizing and `full-width`) are now moved onto the rows it wraps instead of being dropped: side padding goes on every row, the top on the first and the bottom on the last. A wrapped section that has its own background keeps it and is imported with a warning, as is a wrapper background image spread over several sections. `mjmlToDocument` also returns `fonts`, the web fonts declared with `mj-font`, ready to pass to `documentToMjml(document, { fonts })` so they are written back out. Column widths are still rounded to twelfths, and inline `mj-style` is still dropped.
