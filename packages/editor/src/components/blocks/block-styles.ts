import { css } from 'lit';

/** Outline shown around any block when it is hovered or selected. */
export const blockStyles = css`
  :host {
    display: block;
    cursor: pointer;
    position: relative;
  }

  :host([selected]) .wrapper {
    outline: 2px solid var(--pigeon-selected-outline, #3b82f6);
    outline-offset: 0px;
  }

  :host(:hover:not([selected])) .wrapper {
    outline: 1px solid color-mix(in srgb, var(--pigeon-selected-outline, #4f46e5) 60%, transparent);
    outline-offset: 0px;
  }

  .wrapper {
    border-radius: var(--pigeon-radius-sm, 4px);
    transition: outline 0.15s ease;
  }
`;
