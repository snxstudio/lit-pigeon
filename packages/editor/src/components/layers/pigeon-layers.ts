import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { PigeonDocument, RowNode, ColumnNode, ContentBlock, Selection } from '@lit-pigeon/core';
import { getBlockDefinition } from '@lit-pigeon/core';
import { blockIcons } from '../../icons.js';
import { iconStyles } from '../../themes/controls.js';

@customElement('pigeon-layers')
export class PigeonLayers extends LitElement {
  @property({ type: Object })
  doc?: PigeonDocument;

  @property({ type: Object })
  selection: Selection | null = null;

  static styles = [
    iconStyles,
    css`
    :host {
      display: block;
      font-family: var(--pigeon-font);
      font-size: 13px;
    }

    .tree {
      padding: 16px 8px;
    }

    .tree-item {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 30px;
      padding: 0 8px;
      cursor: pointer;
      border-radius: var(--pigeon-radius-sm, 8px);
      transition: background 0.1s;
      color: var(--pigeon-text, #17181c);
    }

    .tree-item:hover {
      background: var(--pigeon-surface-hover, #f0f0f3);
    }

    .tree-item.selected,
    .tree-item.selected .icon {
      background: var(--pigeon-accent, #eef2ff);
      color: var(--pigeon-accent-foreground, #4338ca);
    }

    .tree-item .icon {
      width: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      font-size: 11px;
      font-weight: 600;
      color: var(--pigeon-text-secondary, #5c606b);
      flex-shrink: 0;
    }

    .tree-item .icon svg {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
    }

    .tree-item .label {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .indent-3 { padding-inline-start: 32px; }

    .section-label {
      font-size: 12px;
      font-weight: 600;
      color: var(--pigeon-text, #17181c);
      padding: 0 8px 8px;
    }
  `,
  ];

  render() {
    if (!this.doc) return html``;

    return html`
      <div class="tree">
        <div class="section-label">Document Structure</div>
        ${this.doc.body.rows.map((row, ri) => this._renderRow(row, ri))}
      </div>
    `;
  }

  private _renderRow(row: RowNode, rowIndex: number) {
    const isSelected = this.selection?.type === 'row' && this.selection.rowId === row.id;

    return html`
      <div
        class="tree-item indent-1 ${isSelected ? 'selected' : ''}"
        @click=${() => this._selectRow(row.id)}
      >
        <span class="icon" aria-hidden="true">${blockIcons.row}</span>
        <span class="label">Row ${rowIndex + 1}</span>
      </div>
      ${row.columns.map((col, ci) => this._renderColumn(col, row.id, ci))}
    `;
  }

  private _renderColumn(col: ColumnNode, rowId: string, _colIndex: number) {
    return html`
      ${col.blocks.map((block) => this._renderBlock(block, rowId, col.id))}
    `;
  }

  private _renderBlock(block: ContentBlock, rowId: string, columnId: string) {
    const isSelected = this.selection?.type === 'block' && this.selection.blockId === block.id;
    const def = getBlockDefinition(block.type);
    const icon = def?.icon ?? '?';
    const label = def?.label ?? block.type;

    return html`
      <div
        class="tree-item indent-3 ${isSelected ? 'selected' : ''}"
        @click=${() => this._selectBlock(rowId, columnId, block.id)}
      >
        <span class="icon" aria-hidden="true">${blockIcons[icon] ?? icon}</span>
        <span class="label">${label}</span>
      </div>
    `;
  }

  private _selectRow(rowId: string) {
    this.dispatchEvent(new CustomEvent('row-select', {
      detail: { rowId },
      bubbles: true,
      composed: true,
    }));
  }

  private _selectBlock(_rowId: string, _columnId: string, blockId: string) {
    this.dispatchEvent(new CustomEvent('block-select', {
      detail: { blockId },
      bubbles: true,
      composed: true,
    }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'pigeon-layers': PigeonLayers;
  }
}
