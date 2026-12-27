import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { writeDragTransfer } from '../../dnd/drag-manager.js';
import type { DragItemType } from '../../dnd/drag-manager.js';
import { blockIcons } from '../../icons.js';
import { iconStyles } from '../../themes/controls.js';

@customElement('pigeon-palette-item')
export class PigeonPaletteItem extends LitElement {
  @property({ type: String })
  label = '';

  @property({ type: String })
  icon = '';

  /** 'palette-block' or 'palette-row' */
  @property({ type: String, attribute: 'drag-type' })
  dragType: DragItemType = 'palette-block';

  /** Block type for blocks (e.g. 'text'), unused for rows */
  @property({ type: String, attribute: 'block-type' })
  blockType = '';

  /** Number of columns for row items */
  @property({ type: Number, attribute: 'column-count' })
  columnCount = 1;

  static styles = [
    iconStyles,
    css`
    :host {
      display: block;
    }

    .item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      height: 100%;
      min-height: 72px;
      padding: 8px 6px;
      border: 1px solid transparent;
      border-radius: var(--pigeon-radius, 10px);
      background: var(--pigeon-surface, #f7f7f9);
      color: var(--pigeon-text-secondary, #5c606b);
      box-sizing: border-box;
      cursor: grab;
      transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease, color 0.15s ease;
      user-select: none;
      font-family: var(--pigeon-font);
    }

    .item:hover {
      border-color: var(--pigeon-input, #d6d6de);
      background: var(--pigeon-bg, #ffffff);
      box-shadow: var(--pigeon-shadow);
      color: var(--pigeon-primary, #4f46e5);
    }

    .item:active {
      cursor: grabbing;
      transform: scale(0.98);
    }

    .item:focus-visible {
      outline: none;
      border-color: var(--pigeon-ring);
      box-shadow: var(--pigeon-ring-shadow);
    }

    .icon {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 2px;
      max-width: 100%;
      height: 22px;
      font-size: 15px;
      font-weight: 600;
      line-height: 1;
      font-family: var(--pigeon-font-mono);
    }

    .icon svg {
      width: 22px;
      height: 22px;
    }

    .column {
      flex: 1;
      height: 16px;
      border: 1.5px solid currentColor;
      border-radius: 3px;
      box-sizing: border-box;
    }

    .icon.columns {
      width: 34px;
    }

    .label {
      font-size: 12px;
      font-weight: 500;
      line-height: 1.25;
      text-align: center;
      overflow-wrap: anywhere;
      color: var(--pigeon-text, #17181c);
    }
  `,
  ];

  render() {
    const isRow = this.dragType === 'palette-row';
    const verb = isRow ? 'Add layout' : 'Add block';
    return html`
      <div
        class="item"
        draggable="true"
        role="button"
        tabindex="0"
        aria-label="${verb}: ${this.label}"
        title="Click to add, or drag onto the canvas"
        @click=${this._onClick}
        @dragstart=${this._onDragStart}
        @dragend=${this._onDragEnd}
        @keydown=${this._onKeyDown}
      >
        <span class="icon ${isRow ? 'columns' : ''}" aria-hidden="true">
          ${isRow
            ? Array.from({ length: this.columnCount }, () => html`<i class="column"></i>`)
            : (blockIcons[this.icon] ?? this.icon)}
        </span>
        <span class="label">${this.label}</span>
      </div>
    `;
  }

  /** Suppresses the click that some browsers fire after a drag operation. */
  private _didDrag = false;

  private _onClick() {
    if (this._didDrag) return;
    this._activate();
  }

  private _onKeyDown(e: KeyboardEvent) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    this._activate();
  }

  /**
   * Click/keyboard equivalent of dragging this item onto the canvas: ask the
   * editor to append the block/layout to the document.
   */
  private _activate() {
    this.dispatchEvent(
      new CustomEvent('palette-item-activate', {
        detail: {
          type: this.dragType,
          blockType: this.blockType,
          columnCount: this.columnCount,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _onDragStart(e: DragEvent) {
    this._didDrag = true;
    writeDragTransfer(e, {
      type: this.dragType,
      blockType: this.blockType || undefined,
      columnCount: this.columnCount,
    });

    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'copy';
    }

    // Add a slight delay to allow the browser to create the ghost image
    requestAnimationFrame(() => {
      this.dispatchEvent(new CustomEvent('palette-drag-start', {
        detail: {
          type: this.dragType,
          blockType: this.blockType,
          columnCount: this.columnCount,
        },
        bubbles: true,
        composed: true,
      }));
    });
  }

  private _onDragEnd() {
    // Reset after the tick so a click event fired for the same gesture is
    // still suppressed.
    setTimeout(() => {
      this._didDrag = false;
    }, 0);
    this.dispatchEvent(new CustomEvent('palette-drag-end', {
      bubbles: true,
      composed: true,
    }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'pigeon-palette-item': PigeonPaletteItem;
  }
}
