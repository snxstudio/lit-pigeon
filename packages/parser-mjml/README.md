# @lit-pigeon/parser-mjml

MJML → `PigeonDocument` parser for [Lit Pigeon](https://github.com/snxstudio/lit-pigeon).
Import an existing MJML email template into the editor's JSON document model —
the inverse of [`@lit-pigeon/renderer-mjml`](../renderer-mjml).

## Install

```bash
npm install @lit-pigeon/parser-mjml
```

## Usage

```ts
import { mjmlToDocument } from '@lit-pigeon/parser-mjml';

const mjml = `
  <mjml>
    <mj-body>
      <mj-section>
        <mj-column>
          <mj-text>Hello from MJML</mj-text>
        </mj-column>
      </mj-section>
    </mj-body>
  </mjml>
`;

const { document, warnings, fonts } = mjmlToDocument(mjml);
// `document` is a PigeonDocument you can load into the editor.
// `warnings` lists unsupported tags that were skipped or approximated.
// `fonts` lists the `mj-font` web fonts; pass them to `documentToMjml`.
```

`mjmlToDocument` never throws. Each warning is `{ message, tag? }`, for
example for unknown elements such as `mj-carousel` and custom components,
`css-class` on elements that cannot keep it, and an `mj-wrapper` whose styling
could only be approximated. The padding and background of an `mj-wrapper` are
moved onto the rows it wraps; a wrapped section with its own background, or a
wrapper background image over several sections, is imported with a warning.
Some things are changed or dropped without a warning: `mj-column` widths are
rounded to twelfths of the row, and inline `mj-style` and attributes the
document model has no field for are dropped. The full list is in
[Load and save](../../docs/guide/load-and-save.md#what-the-parser-does-not-keep).

The exported `ParseOptions`, `ParseResult`, and `ParseWarning` types describe
the input and output shapes. In 0.1.7, `ParseOptions.lenient` has no effect and
`ParseWarning.line` is never set.

Part of [Lit Pigeon](https://github.com/snxstudio/lit-pigeon) — open-source drag-and-drop email editor.

## License

MIT
