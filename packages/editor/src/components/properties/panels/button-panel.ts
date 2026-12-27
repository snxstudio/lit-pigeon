import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { Border, BrandColor, ButtonBlock, LinkType, Spacing } from '@lit-pigeon/core';
import { panelStyles } from './panel-styles.js';
import '../controls/alignment-picker.js';
import '../controls/spacing-input.js';
import '../controls/slider-input.js';
import '../controls/color-picker.js';
import '../controls/pigeon-link-type-picker.js';
import { t } from '../../../i18n/index.js';

@customElement('pigeon-button-panel')
export class PigeonButtonPanel extends LitElement {
  @property({ type: Object })
  block!: ButtonBlock;

  @property({ type: String })
  rowId = '';

  @property({ type: String })
  columnId = '';

  @property({ attribute: false })
  swatches: BrandColor[] = [];

  @property({ attribute: false })
  linkTypes: LinkType[] = [];

  static styles = [
    panelStyles,
    css`
      pigeon-link-type-picker {
        display: block;
        max-width: none;
      }
    `,
  ];

  render() {
    if (!this.block) return html``;
    const v = this.block.values;

    return html`
      <h3>${t('panel.button.title')}</h3>

      <div class="field">
        <label>${t('panel.button.buttonText')}</label>
        <input
          type="text"
          .value=${this._contentToText(v.content)}
          @change=${this._onTextChange}
        />
      </div>

      <div class="field">
        <label>${t('panel.common.linkUrl')}</label>
        <input
          type="url"
          .value=${v.href}
          placeholder=${t('panel.common.urlPlaceholder')}
          @change=${this._onHrefChange}
        />
      </div>

      ${this.linkTypes.length ? html`<div class="field">
        <pigeon-link-type-picker
          .linkTypes=${this.linkTypes}
          @link-type-select=${this._onLinkTypeSelect}
        ></pigeon-link-type-picker>
      </div>` : ''}

      <pigeon-color-picker
        label=${t('panel.common.backgroundColor')}
        .value=${v.backgroundColor}
        .swatches=${this.swatches}
        @color-change=${this._onBgColorChange}
      ></pigeon-color-picker>

      <pigeon-color-picker
        label=${t('panel.button.textColor')}
        .value=${v.textColor}
        .swatches=${this.swatches}
        @color-change=${this._onTextColorChange}
      ></pigeon-color-picker>

      <pigeon-slider-input
        label=${t('panel.common.borderRadius')}
        .value=${v.borderRadius}
        min=${0}
        max=${50}
        step=${1}
        @slider-change=${this._onBorderRadiusChange}
      ></pigeon-slider-input>

      <div class="field">
        <label>${t('panel.button.border')}</label>
        <select @change=${this._onBorderStyleChange}>
          <option value="none" ?selected=${!v.border}>${t('panel.button.borderNone')}</option>
          <option value="solid" ?selected=${v.border?.style === 'solid'}>${t('panel.button.borderSolid')}</option>
          <option value="dashed" ?selected=${v.border?.style === 'dashed'}>${t('panel.button.borderDashed')}</option>
          <option value="dotted" ?selected=${v.border?.style === 'dotted'}>${t('panel.button.borderDotted')}</option>
        </select>
      </div>

      ${v.border ? html`
        <pigeon-slider-input
          label=${t('panel.button.borderWidth')}
          .value=${v.border.width}
          min=${1}
          max=${10}
          step=${1}
          unit="px"
          @slider-change=${this._onBorderWidthChange}
        ></pigeon-slider-input>

        <pigeon-color-picker
          label=${t('panel.button.borderColor')}
          .value=${v.border.color}
          .swatches=${this.swatches}
          @color-change=${this._onBorderColorChange}
        ></pigeon-color-picker>
      ` : ''}

      <pigeon-slider-input
        label=${t('panel.common.fontSize')}
        .value=${v.fontSize}
        min=${10}
        max=${36}
        step=${1}
        @slider-change=${this._onFontSizeChange}
      ></pigeon-slider-input>

      <div class="field">
        <label>${t('panel.button.fontWeight')}</label>
        <select .value=${v.fontWeight} @change=${this._onFontWeightChange}>
          <option value="400">${t('panel.button.fontWeight.normal')}</option>
          <option value="500">${t('panel.button.fontWeight.medium')}</option>
          <option value="600">${t('panel.button.fontWeight.semibold')}</option>
          <option value="700">${t('panel.button.fontWeight.bold')}</option>
        </select>
      </div>

      <pigeon-alignment-picker
        label=${t('panel.common.alignment')}
        .value=${v.alignment}
        @alignment-change=${this._onAlignChange}
      ></pigeon-alignment-picker>

      <div class="toggle-row">
        <span class="toggle-label">${t('panel.button.fullWidth')}</span>
        <label class="toggle">
          <input
            type="checkbox"
            .checked=${v.fullWidth}
            @change=${this._onFullWidthChange}
          />
          <span class="toggle-track"></span>
        </label>
      </div>

      <pigeon-spacing-input
        label=${t('panel.common.outerPadding')}
        .value=${v.padding}
        @spacing-change=${this._onPaddingChange}
      ></pigeon-spacing-input>

      <pigeon-spacing-input
        label=${t('panel.common.innerPadding')}
        .value=${v.innerPadding}
        @spacing-change=${this._onInnerPaddingChange}
      ></pigeon-spacing-input>

      <pigeon-rich-text-format></pigeon-rich-text-format>
    `;
  }

  private _emit(values: Record<string, unknown>) {
    this.dispatchEvent(new CustomEvent('property-change', {
      detail: {
        rowId: this.rowId,
        columnId: this.columnId,
        blockId: this.block.id,
        values,
      },
      bubbles: true,
      composed: true,
    }));
  }

  private _onTextChange(e: Event) {
    const raw = (e.target as HTMLInputElement).value;
    const escaped = raw
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    this._emit({ content: `<p>${escaped}</p>` });
  }

  private _contentToText(content: string): string {
    // Strip a single wrapping <p> and any other HTML tags, then unescape
    // the common entities we ourselves emit. Good enough until inline
    // rich-text editing lands and this panel grows real format controls.
    return content
      .replace(/^\s*<p>([\s\S]*?)<\/p>\s*$/i, '$1')
      .replace(/<[^>]+>/g, '')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
  }

  private _onHrefChange(e: Event) {
    this._emit({ href: (e.target as HTMLInputElement).value });
  }

  private _onLinkTypeSelect(e: CustomEvent<{ href: string }>) {
    this._emit({ href: e.detail.href });
  }

  private _onBgColorChange(e: CustomEvent<{ value: string }>) {
    this._emit({ backgroundColor: e.detail.value });
  }

  private _onTextColorChange(e: CustomEvent<{ value: string }>) {
    this._emit({ textColor: e.detail.value });
  }

  private _onBorderRadiusChange(e: CustomEvent<{ value: number }>) {
    this._emit({ borderRadius: e.detail.value });
  }

  /**
   * "None" clears the border rather than storing a zero-width one, so the
   * renderer leaves the attribute off and MJML's own `border: none` stands.
   * Turning one on starts from the text colour, which is the edge an outline
   * button almost always wants.
   */
  private _onBorderStyleChange(e: Event) {
    const style = (e.target as HTMLSelectElement).value as Border['style'] | 'none';
    if (style === 'none') {
      this._emit({ border: undefined });
      return;
    }
    const current = this.block.values.border;
    this._emit({
      border: {
        width: current?.width ?? 1,
        style,
        color: current?.color ?? this.block.values.textColor,
      },
    });
  }

  private _onBorderWidthChange(e: CustomEvent<{ value: number }>) {
    const border = this.block.values.border;
    if (border) this._emit({ border: { ...border, width: e.detail.value } });
  }

  private _onBorderColorChange(e: CustomEvent<{ value: string }>) {
    const border = this.block.values.border;
    if (border) this._emit({ border: { ...border, color: e.detail.value } });
  }

  private _onFontSizeChange(e: CustomEvent<{ value: number }>) {
    this._emit({ fontSize: e.detail.value });
  }

  private _onFontWeightChange(e: Event) {
    this._emit({ fontWeight: (e.target as HTMLSelectElement).value });
  }

  private _onAlignChange(e: CustomEvent<{ value: string }>) {
    this._emit({ alignment: e.detail.value });
  }

  private _onFullWidthChange(e: Event) {
    this._emit({ fullWidth: (e.target as HTMLInputElement).checked });
  }

  private _onPaddingChange(e: CustomEvent<{ value: Spacing }>) {
    this._emit({ padding: e.detail.value });
  }

  private _onInnerPaddingChange(e: CustomEvent<{ value: Spacing }>) {
    this._emit({ innerPadding: e.detail.value });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'pigeon-button-panel': PigeonButtonPanel;
  }
}
