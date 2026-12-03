import { describe, it, expect } from 'vitest';
import { documentToMjml } from '@lit-pigeon/renderer-mjml';
import { mjmlToDocument } from '../src/index.js';

function parse(head: string) {
  return mjmlToDocument(`<mjml><mj-head>${head}</mj-head><mj-body>
    <mj-section><mj-column><mj-text>Hi</mj-text></mj-column></mj-section>
  </mj-body></mjml>`);
}

describe('mj-font → fonts', () => {
  it('reads each mj-font into a font definition', () => {
    const { fonts } = parse(`
      <mj-font name="Lato" href="https://fonts.example.com/lato.css" />
      <mj-font name="Open Sans" href="https://fonts.example.com/open-sans.css"></mj-font>
    `);

    expect(fonts).toEqual([
      { name: 'Lato', family: 'Lato', url: 'https://fonts.example.com/lato.css' },
      { name: 'Open Sans', family: 'Open Sans', url: 'https://fonts.example.com/open-sans.css' },
    ]);
  });

  it('skips an mj-font with no name or no href', () => {
    expect(parse('<mj-font name="Lato" /><mj-font href="https://fonts.example.com/x.css" />').fonts).toEqual([]);
  });

  it('returns no fonts when the head declares none, or there is no head', () => {
    expect(parse('<mj-title>Plain</mj-title>').fonts).toEqual([]);
    expect(mjmlToDocument('<mjml><mj-body></mj-body></mjml>').fonts).toEqual([]);
    expect(mjmlToDocument('not mjml').fonts).toEqual([]);
  });

  it('survives a round trip when the fonts are passed to documentToMjml', () => {
    const first = parse('<mj-font name="Lato" href="https://fonts.example.com/lato.css?a=1&amp;b=2" />');
    const mjml = documentToMjml(first.document, { fonts: first.fonts });

    expect(mjml).toContain('<mj-font name="Lato" href="https://fonts.example.com/lato.css?a=1&amp;b=2" />');

    const second = mjmlToDocument(mjml);
    expect(second.fonts).toEqual(first.fonts);
    expect(documentToMjml(second.document, { fonts: second.fonts })).toBe(mjml);
  });
});
