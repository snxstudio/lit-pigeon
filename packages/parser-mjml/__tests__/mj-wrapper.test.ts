import { describe, it, expect } from 'vitest';
import { documentToMjml } from '@lit-pigeon/renderer-mjml';
import { mjmlToDocument } from '../src/index.js';

function parse(body: string) {
  return mjmlToDocument(`<mjml><mj-body>${body}</mj-body></mjml>`);
}

const SECTION = '<mj-section padding="0"><mj-column><mj-text>Inside</mj-text></mj-column></mj-section>';

describe('mj-wrapper styling → the rows it wraps', () => {
  it('gives a wrapped section the wrapper background colour', () => {
    const { document, warnings } = parse(
      `<mj-wrapper padding="0" background-color="#ffeedd">${SECTION}${SECTION}</mj-wrapper>`,
    );

    expect(document.body.rows.map((row) => row.attributes.backgroundColor)).toEqual(['#ffeedd', '#ffeedd']);
    expect(warnings).toEqual([]);
  });

  it('adds the side padding to every row, the top to the first and the bottom to the last', () => {
    const { document } = parse(
      `<mj-wrapper padding="10px 20px 30px 40px">${SECTION}
        <mj-section padding="5px"><mj-column><mj-text>Middle</mj-text></mj-column></mj-section>
        ${SECTION}</mj-wrapper>`,
    );

    expect(document.body.rows.map((row) => row.attributes.padding)).toEqual([
      { top: 10, right: 20, bottom: 0, left: 40 },
      { top: 5, right: 25, bottom: 5, left: 45 },
      { top: 0, right: 20, bottom: 30, left: 40 },
    ]);
  });

  it('applies MJML’s default 20px 0 wrapper padding when none is set', () => {
    const { document } = parse(`<mj-wrapper>${SECTION}</mj-wrapper>`);

    expect(document.body.rows[0].attributes.padding).toEqual({ top: 20, right: 0, bottom: 20, left: 0 });
  });

  it('carries the background image, its sizing and full-width', () => {
    const { attributes } = parse(
      `<mj-wrapper full-width="full-width" background-url="/pattern.png" background-repeat="no-repeat"
        background-size="cover" background-position="center center">${SECTION}</mj-wrapper>`,
    ).document.body.rows[0];

    expect(attributes.fullWidth).toBe(true);
    expect(attributes.backgroundImage).toBe('/pattern.png');
    expect(attributes.backgroundRepeat).toBe('no-repeat');
    expect(attributes.backgroundSize).toBe('cover');
    expect(attributes.backgroundPosition).toBe('center center');
  });

  it('warns that a wrapper background image is repeated on each section', () => {
    const { warnings } = parse(`<mj-wrapper background-url="/pattern.png">${SECTION}${SECTION}</mj-wrapper>`);

    expect(warnings).toEqual([
      {
        message: 'An mj-wrapper background image was repeated on each of its sections',
        tag: 'mj-wrapper',
      },
    ]);
  });

  it('keeps a section’s own background and warns that it covers the wrapper padding', () => {
    const { document, warnings } = parse(
      `<mj-wrapper padding="10px" background-color="#ffeedd">
        <mj-section padding="0" background-color="#222222"><mj-column><mj-text>Dark</mj-text></mj-column></mj-section>
      </mj-wrapper>`,
    );

    expect(document.body.rows[0].attributes.backgroundColor).toBe('#222222');
    expect(document.body.rows[0].attributes.padding).toEqual({ top: 10, right: 10, bottom: 10, left: 10 });
    expect(warnings).toEqual([
      {
        message: 'A section with its own background covers the padding of its mj-wrapper',
        tag: 'mj-wrapper',
      },
    ]);
  });

  it('does not warn when the wrapper has no styling to lose', () => {
    const { warnings } = parse(
      `<mj-wrapper padding="0">
        <mj-section background-color="#222222"><mj-column><mj-text>Dark</mj-text></mj-column></mj-section>
      </mj-wrapper>`,
    );

    expect(warnings).toEqual([]);
  });

  it('writes the styling back out on the sections and is stable on re-import', () => {
    const { document } = parse(
      `<mj-wrapper padding="24px 16px" background-color="#ffeedd">${SECTION}${SECTION}</mj-wrapper>`,
    );
    const mjml = documentToMjml(document);

    expect(mjml).toContain('<mj-section padding="24px 16px 0px 16px" background-color="#ffeedd">');
    expect(mjml).toContain('<mj-section padding="0px 16px 24px 16px" background-color="#ffeedd">');
    expect(documentToMjml(mjmlToDocument(mjml).document)).toBe(mjml);
  });
});
