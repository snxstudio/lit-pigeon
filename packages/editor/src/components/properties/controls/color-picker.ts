import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';
import type { BrandColor } from '@lit-pigeon/core';
import { t } from '../../../i18n/index.js';
import { fieldStyles } from '../../../themes/controls.js';

@customElement('pigeon-color-picker')
export class PigeonColorPicker extends LitElement {
  @property({ type: String })
  label = t('control.color.label');

  @property({ type: String })
  value = '#000000';

  /** Optional brand-kit swatches rendered as quick-pick buttons. */
  @property({ attribute: false })
  swatches: BrandColor[] = [];

  static styles = [
    fieldStyles,
    css`
      :host {
        display: block;
        margin-bottom: 14px;
      }

      .color-row {
        position: relative;
      }

      input[type='text'] {
        padding-inline-start: 36px;
        font-family: var(--pigeon-font-mono);
        font-size: 12px;
      }

      input[type='color'] {
        position: absolute;
        top: 6px;
        inset-inline-start: 6px;
        width: 20px;
        height: 20px;
        padding: 0;
        appearance: none;
        -webkit-appearance: none;
        border: 1px solid var(--pigeon-input, #d6d6de);
        border-radius: 5px;
        background: none;
        cursor: pointer;
      }

      input[type='color']:focus-visible {
        outline: none;
      }

      input[type='color']::-webkit-color-swatch-wrapper {
        padding: 0;
      }

      input[type='color']::-webkit-color-swatch {
        border: none;
        border-radius: 4px;
      }

      input[type='color']::-moz-color-swatch {
        border: none;
        border-radius: 4px;
      }

      .swatches {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 8px;
      }

      .swatch {
        width: 20px;
        height: 20px;
        border-radius: 5px;
        border: 1px solid var(--pigeon-input, #d6d6de);
        padding: 0;
        cursor: pointer;
        transition: border-color 0.15s ease, box-shadow 0.15s ease;
      }

      .swatch:hover {
        border-color: var(--pigeon-ring);
      }

      .swatch:focus-visible {
        outline: none;
        box-shadow: var(--pigeon-ring-shadow);
      }
    `,
  ];

  render() {
    return html`
      <label>${this.label}</label>
      <div class="color-row">
        <input type="color" .value=${this.value} @input=${this._onColorInput} />
        <input type="text" .value=${this.value} @change=${this._onTextChange} maxlength="7" />
      </div>
      ${this.swatches.length
        ? html`<div class="swatches">
            ${/* BrandColor.value is trusted brand-kit config */
            this.swatches.map(
              (s) => html`<button
                class="swatch"
                type="button"
                title=${`${s.name} (${s.value})`}
                aria-label=${s.name}
                style=${styleMap({ background: s.value })}
                @click=${() => this._applySwatch(s.value)}
              ></button>`,
            )}
          </div>`
        : ''}
    `;
  }

  private _applySwatch(value: string) {
    this.value = value;
    this._emitChange();
  }

  private _onColorInput(e: Event) {
    const input = e.target as HTMLInputElement;
    this.value = input.value;
    this._emitChange();
  }

  private _onTextChange(e: Event) {
    const input = e.target as HTMLInputElement;
    const val = input.value.trim();
    if (/^#[0-9a-fA-F]{3,6}$/.test(val)) {
      this.value = val;
      this._emitChange();
    }
  }

  private _emitChange() {
    this.dispatchEvent(new CustomEvent('color-change', {
      detail: { value: this.value },
      bubbles: true,
      composed: true,
    }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'pigeon-color-picker': PigeonColorPicker;
  }
}
