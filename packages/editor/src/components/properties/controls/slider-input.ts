import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { fieldStyles } from '../../../themes/controls.js';

@customElement('pigeon-slider-input')
export class PigeonSliderInput extends LitElement {
  @property({ type: String })
  label = '';

  @property({ type: Number })
  value = 0;

  @property({ type: Number })
  min = 0;

  @property({ type: Number })
  max = 100;

  @property({ type: Number })
  step = 1;

  @property({ type: String })
  unit = 'px';

  static styles = [
    fieldStyles,
    css`
      :host {
        display: block;
        margin-bottom: 14px;
      }

      .row {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      input[type='range'] {
        flex: 1;
        min-width: 0;
        height: 4px;
        margin: 0;
        -webkit-appearance: none;
        appearance: none;
        background: linear-gradient(var(--pigeon-primary, #4f46e5) 0 0) left / var(--fill) 100% no-repeat
          var(--pigeon-border, #e7e7ec);
        border-radius: 2px;
        outline: none;
      }

      :host(:dir(rtl)) input[type='range'] {
        background-position: right;
      }

      input[type='range']::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 16px;
        height: 16px;
        border: 1px solid rgb(0 0 0 / 0.12);
        border-radius: 50%;
        background: white;
        box-shadow: var(--pigeon-shadow);
        cursor: pointer;
      }

      input[type='range']::-moz-range-thumb {
        width: 14px;
        height: 14px;
        border: 1px solid rgb(0 0 0 / 0.12);
        border-radius: 50%;
        background: white;
        box-shadow: var(--pigeon-shadow);
        cursor: pointer;
      }

      input[type='range']:focus-visible {
        box-shadow: var(--pigeon-ring-shadow);
      }

      .number-group {
        position: relative;
        width: 72px;
      }

      input[type='number'] {
        padding-inline-end: 26px;
        font-size: 12px;
      }

      .unit {
        position: absolute;
        top: 0;
        inset-inline-end: 10px;
        font-size: 11px;
        line-height: 32px;
        color: var(--pigeon-text-secondary, #5c606b);
        font-family: var(--pigeon-font);
        pointer-events: none;
      }
    `,
  ];

  render() {
    return html`
      ${this.label ? html`<span class="label">${this.label}</span>` : ''}
      <div class="row">
        <input
          type="range"
          min=${this.min}
          max=${this.max}
          step=${this.step}
          .value=${String(this.value)}
          style="--fill: ${((this.value - this.min) / (this.max - this.min)) * 100}%"
          @input=${this._onSlider}
        />
        <div class="number-group">
          <input
            type="number"
            .value=${String(this.value)}
            min=${this.min}
            max=${this.max}
            step=${this.step}
            @change=${this._onNumber}
          />
          <span class="unit">${this.unit}</span>
        </div>
      </div>
    `;
  }

  private _onSlider(e: Event) {
    const input = e.target as HTMLInputElement;
    this.value = parseFloat(input.value);
    this._emitChange();
  }

  private _onNumber(e: Event) {
    const input = e.target as HTMLInputElement;
    let val = parseFloat(input.value);
    val = Math.min(this.max, Math.max(this.min, isNaN(val) ? this.min : val));
    this.value = val;
    this._emitChange();
  }

  private _emitChange() {
    this.dispatchEvent(new CustomEvent('slider-change', {
      detail: { value: this.value },
      bubbles: true,
      composed: true,
    }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'pigeon-slider-input': PigeonSliderInput;
  }
}
