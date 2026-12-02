import { describe, it, expect } from 'vitest';
import mjml2html from 'mjml';
import { createBlock, createColumn, createDefaultDocument, createRow } from '@lit-pigeon/core';
import { documentToMjml } from '../src/index.js';

describe('social icons', () => {
  const doc = createDefaultDocument('Social');
  const social = createBlock('social', {
    icons: [
      { type: 'twitter', href: 'https://x.com/acme' },
      { type: 'facebook', href: 'https://facebook.com/acme' },
    ],
  });
  doc.body.rows = [createRow([createColumn([social])], [12])];
  const mjml = documentToMjml(doc);

  it('show X for twitter, as the canvas does', () => {
    const { html, errors } = mjml2html(mjml);
    expect(errors).toEqual([]);
    expect(html).toContain('twitter-x.png');
  });

  it('link to the address given, not to a share dialog', () => {
    const { html } = mjml2html(mjml);
    expect(html).toContain('href="https://x.com/acme"');
    expect(html).toContain('href="https://facebook.com/acme"');
  });
});
