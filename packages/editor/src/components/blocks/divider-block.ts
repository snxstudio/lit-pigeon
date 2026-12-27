import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { DividerBlock } from '@lit-pigeon/core';
import { blockStyles } from './block-styles.js';

@customElement('pigeon-divider-block')
export class PigeonDividerBlock extends LitElement {
  @property({ type: Object })
  block!: DividerBlock;

  @property({ type: Boolean, reflect: true })
  selected = false;

  static styles = [
    blockStyles,
    css`
    hr {
      border: none;
      margin: 0;
    }
  `,
  ];

  render() {
    if (!this.block) return html``;
    const v = this.block.values;
    const padStyle = `padding: ${v.padding.top}px ${v.padding.right}px ${v.padding.bottom}px ${v.padding.left}px;`;
    const hrStyle = `
      border-top: ${v.borderWidth}px ${v.borderStyle} ${v.borderColor};
      width: ${v.width};
    `;

    return html`
      <div
        class="wrapper"
        style="${padStyle}"
        @click=${this._handleClick}
      >
        <hr style="${hrStyle}" />
      </div>
    `;
  }

  private _handleClick(e: Event) {
    e.stopPropagation();
    this.dispatchEvent(new CustomEvent('block-select', {
      detail: { blockId: this.block.id },
      bubbles: true,
      composed: true,
    }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'pigeon-divider-block': PigeonDividerBlock;
  }
}
