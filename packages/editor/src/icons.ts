import { html, svg, type TemplateResult } from 'lit';

const frame = svg`<rect x="3" y="4" width="18" height="16" rx="2.5"/>`;

/** Drawings a block definition can name as its `icon`; any other value is shown as text. Styled by `iconStyles`. */
export const blockIcons: Record<string, TemplateResult> = {
  row: html`<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="10" rx="2"/></svg>`,
  text: html`<svg viewBox="0 0 24 24"><path d="M5 7V5h14v2M12 5v14m-3 0h6"/></svg>`,
  image: html`<svg viewBox="0 0 24 24">${frame}<circle cx="8.5" cy="9.5" r="1.5"/><path d="M20.5 15.5L16 11l-8.5 8.5"/></svg>`,
  button: html`<svg viewBox="0 0 24 24"><rect x="2.5" y="7" width="19" height="10" rx="3.5"/><path d="M8 12h8"/></svg>`,
  divider: html`<svg viewBox="0 0 24 24"><path d="M3 12h18"/><path d="M8 6.5h8m-8 11h8" opacity=".45"/></svg>`,
  spacer: html`<svg viewBox="0 0 24 24"><path d="M4 3.5h16m-16 17h16M12 8v8m-2.5-5.5L12 8l2.5 2.5m-5 3L12 16l2.5-2.5"/></svg>`,
  social: html`<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="2.5"/><circle cx="17.5" cy="5.5" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.1-4.1m-7.1 6.5l7.1 4.1"/></svg>`,
  html: html`<svg viewBox="0 0 24 24"><path d="M7.5 7l-5 5 5 5m9-10l5 5-5 5m-3-12l-3 14"/></svg>`,
  hero: html`<svg viewBox="0 0 24 24">${frame}<path d="M7 9.5h10M9 12.5h6m-4 3.5h2"/></svg>`,
  navbar: html`<svg viewBox="0 0 24 24">${frame}<path d="M3 9.5h18M6.5 6.8h2m3 0h2m3 0h1"/></svg>`,
  video: html`<svg viewBox="0 0 24 24">${frame}<path d="M10 9l5 3-5 3z"/></svg>`,
  countdown: html`<svg viewBox="0 0 24 24"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.5M9.5 2.5h5"/></svg>`,
  accordion: html`<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="8" rx="2"/><path d="M14.5 7.2L16 8.8l1.5-1.6M3 16h18M3 20h18"/></svg>`,
  table: html`<svg viewBox="0 0 24 24">${frame}<path d="M3 9.5h18M3 15h18M9.5 4v16"/></svg>`,
  carousel: html`<svg viewBox="0 0 24 24"><rect x="6.5" y="5" width="11" height="14" rx="2"/><path d="M2.5 8v8m19-8v8"/></svg>`,
};

export const deviceIcons = {
  desktop: html`<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>`,
  tablet: html`<svg viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2.5"/><path d="M11 18.5h2"/></svg>`,
  mobile: html`<svg viewBox="0 0 24 24"><rect x="6.5" y="2" width="11" height="20" rx="2.5"/><path d="M11 18.5h2"/></svg>`,
};
