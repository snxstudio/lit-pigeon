import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { SpacerBlock } from '@lit-pigeon/core';
import { blockStyles } from './block-styles.js';

@customElement('pigeon-spacer-block')
export class PigeonSpacerBlock extends LitElement {
  @property({ type: Object })
  block!: SpacerBlock;

  @property({ type: Boolean, reflect: true })
  selected = false;

  static styles = [
    blockStyles,
    css`
    .wrapper {
      position: relative;
    }

    .label {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 11px;
      font-family: var(--pigeon-font);
      opacity: 0;
      transition: opacity 0.15s ease;
      pointer-events: none;
      white-space: nowrap;
    }

    :host(:hover) .label,
    :host([selected]) .label {
      opacity: 1;
    }
  `,
  ];

  render() {
    if (!this.block) return html``;
    const v = this.block.values;

    return html`
      <div
        class="wrapper"
        style="height: ${v.height}px;"
        @click=${this._handleClick}
      >
        <span class="label">${v.height}px</span>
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
    'pigeon-spacer-block': PigeonSpacerBlock;
  }
}
