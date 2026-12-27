import { css } from 'lit';

export const iconStyles = css`
  svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
`;

/** A track of joined choices with the active one raised. */
export const segmentedStyles = css`
  .segmented {
    display: flex;
    gap: 2px;
    padding: 2px;
    border-radius: var(--pigeon-radius-sm, 8px);
    background: var(--pigeon-muted, #f0f0f3);
  }

  .segmented button {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    min-height: 28px;
    padding: 0 10px;
    border: none;
    border-radius: calc(var(--pigeon-radius-sm, 8px) - 2px);
    background: transparent;
    color: var(--pigeon-text-secondary, #5c606b);
    font-family: var(--pigeon-font);
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease;
  }

  .segmented button:hover {
    color: var(--pigeon-text, #17181c);
  }

  .segmented button.active {
    background: color-mix(in srgb, var(--pigeon-bg, #ffffff) 85%, white);
    color: var(--pigeon-text, #17181c);
    box-shadow: var(--pigeon-shadow-sm);
  }

  .segmented button:focus-visible {
    outline: none;
    box-shadow: var(--pigeon-ring-shadow);
  }

  .segmented svg {
    width: 16px;
    height: 16px;
  }
`;
