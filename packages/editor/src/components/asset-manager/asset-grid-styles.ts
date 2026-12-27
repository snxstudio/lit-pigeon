import { css } from 'lit';

/** Image cards and empty states, shared by the Library and Stock tabs. */
export const assetGridStyles = css`
  .asset-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 10px;
  }

  .asset-card {
    cursor: pointer;
    border: 1px solid var(--pigeon-border, #e7e7ec);
    border-radius: var(--pigeon-radius, 10px);
    overflow: hidden;
    background: var(--pigeon-bg, #ffffff);
    display: flex;
    flex-direction: column;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
    text-align: left;
    padding: 0;
    font-family: inherit;
  }

  .asset-card:hover,
  .asset-card:focus-visible {
    border-color: var(--pigeon-primary, #3b82f6);
    box-shadow: var(--pigeon-ring-shadow);
    outline: none;
  }

  .asset-thumb {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: var(--pigeon-surface, #f1f5f9);
    display: block;
  }

  .empty-library,
  .stock-idle,
  .library-spinner {
    padding: 32px 16px;
    text-align: center;
    color: var(--pigeon-text-secondary, #5c606b);
    font-size: 13px;
  }
`;
