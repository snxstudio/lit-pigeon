import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { t } from '../../../i18n/index.js';
import { fieldStyles, iconStyles, segmentedStyles } from '../../../themes/controls.js';

@customElement('pigeon-alignment-picker')
export class PigeonAlignmentPicker extends LitElement {
  @property({ type: String })
  label = 'Alignment';

  @property({ type: String })
  value: 'left' | 'center' | 'right' = 'left';

  static styles = [
    fieldStyles,
    iconStyles,
    segmentedStyles,
    css`
      :host {
        display: block;
        margin-bottom: 14px;
      }
    `,
  ];

  render() {
    return html`
      <span class="label" id="align-label">${this.label}</span>
      <div class="segmented" role="group" aria-labelledby="align-label">
        <button
          class="${this.value === 'left' ? 'active' : ''}"
          aria-label=${t('control.alignment.left')}
          aria-pressed=${this.value === 'left'}
          @click=${() => this._select('left')}
          title=${t('control.alignment.left')}
        >
          <svg viewBox="0 0 24 24">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="15" y2="12"/>
            <line x1="3" y1="18" x2="18" y2="18"/>
          </svg>
        </button>
        <button
          class="${this.value === 'center' ? 'active' : ''}"
          aria-label=${t('control.alignment.center')}
          aria-pressed=${this.value === 'center'}
          @click=${() => this._select('center')}
          title=${t('control.alignment.center')}
        >
          <svg viewBox="0 0 24 24">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="6" y1="12" x2="18" y2="12"/>
            <line x1="4" y1="18" x2="20" y2="18"/>
          </svg>
        </button>
        <button
          class="${this.value === 'right' ? 'active' : ''}"
          aria-label=${t('control.alignment.right')}
          aria-pressed=${this.value === 'right'}
          @click=${() => this._select('right')}
          title=${t('control.alignment.right')}
        >
          <svg viewBox="0 0 24 24">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="9" y1="12" x2="21" y2="12"/>
            <line x1="6" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      </div>
    `;
  }

  private _select(align: 'left' | 'center' | 'right') {
    this.value = align;
    this.dispatchEvent(new CustomEvent('alignment-change', {
      detail: { value: align },
      bubbles: true,
      composed: true,
    }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'pigeon-alignment-picker': PigeonAlignmentPicker;
  }
}
