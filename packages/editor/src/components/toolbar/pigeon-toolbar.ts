import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { t } from '../../i18n/index.js';
import { deviceIcons } from '../../icons.js';
import { iconStyles, segmentedStyles } from '../../themes/controls.js';

@customElement('pigeon-toolbar')
export class PigeonToolbar extends LitElement {
  @property({ type: Boolean, attribute: 'can-undo' })
  canUndo = false;

  @property({ type: Boolean, attribute: 'can-redo' })
  canRedo = false;

  @property({ type: String })
  device: 'desktop' | 'tablet' | 'mobile' = 'desktop';

  @property({ type: Boolean })
  fullscreen = false;

  /** Hides the actions that change the document (undo, redo, templates, history). */
  @property({ type: Boolean })
  readonly = false;

  /** Shows the version history button. */
  @property({ type: Boolean })
  history = false;

  @state()
  private _exportMenuOpen = false;

  connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'toolbar');
    if (!this.hasAttribute('aria-label')) {
      this.setAttribute('aria-label', 'Editor toolbar');
    }
  }

  static styles = [
    iconStyles,
    segmentedStyles,
    css`
    :host {
      display: flex;
      align-items: center;
      height: var(--pigeon-toolbar-height, 48px);
      background: var(--pigeon-bg, #ffffff);
      border-bottom: 1px solid var(--pigeon-border, #e2e8f0);
      padding: 0 12px;
      gap: 4px;
      box-sizing: border-box;
      font-family: var(--pigeon-font);
    }

    .start,
    .end {
      display: flex;
      flex: 1;
      align-items: center;
      gap: 4px;
    }

    .end {
      justify-content: flex-end;
    }

    .segmented button {
      width: 40px;
    }

    .separator {
      width: 1px;
      height: 20px;
      background: var(--pigeon-border, #e7e7ec);
      margin: 0 6px;
    }

    :is(.start, .end) button {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 32px;
      padding: 0 10px;
      border: none;
      border-radius: var(--pigeon-radius-sm, 8px);
      background: transparent;
      color: var(--pigeon-text, #17181c);
      cursor: pointer;
      font-family: var(--pigeon-font);
      font-size: 13px;
      font-weight: 500;
      transition: background 0.15s ease, color 0.15s ease;
      gap: 6px;
      white-space: nowrap;
    }

    :is(.start, .end) button:hover:not(:disabled) {
      background: var(--pigeon-surface-hover, #f0f0f3);
    }

    button:focus-visible {
      outline: none;
      box-shadow: var(--pigeon-ring-shadow);
      z-index: 1;
    }

    button:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    button.icon-btn {
      width: 32px;
      padding: 0;
    }

    button.primary {
      margin-inline-start: 6px;
      padding: 0 12px;
      background: var(--pigeon-primary, #4f46e5);
      color: var(--pigeon-primary-foreground, #ffffff);
    }

    button.primary:hover:not(:disabled) {
      background: var(--pigeon-primary-hover, #4338ca);
    }

    svg {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
    }

    .export-wrapper {
      position: relative;
    }

    .export-menu {
      position: absolute;
      top: 100%;
      inset-inline-end: 0;
      margin-top: 6px;
      background: var(--pigeon-bg, #ffffff);
      border: 1px solid var(--pigeon-border, #e7e7ec);
      border-radius: var(--pigeon-radius, 10px);
      box-shadow: var(--pigeon-shadow-lg);
      min-width: 168px;
      padding: 4px;
      z-index: 100;
    }

    .export-menu button {
      width: 100%;
      justify-content: flex-start;
      font-weight: 400;
    }
  `,
  ];

  render() {
    return html`
      <div class="start">
      ${this.readonly ? '' : html`<button
        class="icon-btn"
        part="toolbar-button toolbar-button-undo"
        title=${t('toolbar.undo')}
        aria-label=${t('toolbar.undo')}
        ?disabled=${!this.canUndo}
        @click=${this._onUndo}
      >
        <svg viewBox="0 0 24 24">
          <polyline points="1 4 1 10 7 10"/>
          <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
        </svg>
      </button>

      <button
        class="icon-btn"
        part="toolbar-button toolbar-button-redo"
        title=${t('toolbar.redo')}
        aria-label=${t('toolbar.redo')}
        ?disabled=${!this.canRedo}
        @click=${this._onRedo}
      >
        <svg viewBox="0 0 24 24">
          <polyline points="23 4 23 10 17 10"/>
          <path d="M20.49 15a9 9 0 1 1-2.13-9.36L23 10"/>
        </svg>
      </button>

      `}
      </div>

      <div class="segmented" role="group" aria-label=${t('toolbar.preview-device')}>
        <button
          part="toolbar-device toolbar-device-desktop"
          class="${this.device === 'desktop' ? 'active' : ''}"
          title=${t('toolbar.desktop-view')}
          aria-label=${t('toolbar.desktop-view')}
          aria-pressed=${this.device === 'desktop'}
          @click=${() => this._onDeviceChange('desktop')}
        >
          ${deviceIcons.desktop}
        </button>
        <button
          part="toolbar-device toolbar-device-tablet"
          class="${this.device === 'tablet' ? 'active' : ''}"
          title=${t('toolbar.tablet-view-title')}
          aria-label=${t('toolbar.tablet-view')}
          aria-pressed=${this.device === 'tablet'}
          @click=${() => this._onDeviceChange('tablet')}
        >
          ${deviceIcons.tablet}
        </button>
        <button
          part="toolbar-device toolbar-device-mobile"
          class="${this.device === 'mobile' ? 'active' : ''}"
          title=${t('toolbar.mobile-view-title')}
          aria-label=${t('toolbar.mobile-view')}
          aria-pressed=${this.device === 'mobile'}
          @click=${() => this._onDeviceChange('mobile')}
        >
          ${deviceIcons.mobile}
        </button>
      </div>

      <div class="end">
      <button
        class="icon-btn"
        part="toolbar-button toolbar-button-fullscreen"
        title=${this.fullscreen ? t('toolbar.exit-fullscreen') : t('toolbar.fullscreen')}
        aria-label=${this.fullscreen ? t('toolbar.exit-fullscreen') : t('toolbar.enter-fullscreen')}
        aria-pressed=${this.fullscreen}
        @click=${this._onFullscreen}
      >
        ${this.fullscreen
          ? html`<svg viewBox="0 0 24 24">
              <polyline points="4 14 10 14 10 20"/>
              <polyline points="20 10 14 10 14 4"/>
              <line x1="14" y1="10" x2="21" y2="3"/>
              <line x1="3" y1="21" x2="10" y2="14"/>
            </svg>`
          : html`<svg viewBox="0 0 24 24">
              <polyline points="15 3 21 3 21 9"/>
              <polyline points="9 21 3 21 3 15"/>
              <line x1="21" y1="3" x2="14" y2="10"/>
              <line x1="3" y1="21" x2="10" y2="14"/>
            </svg>`}
      </button>

      <div class="separator"></div>

      ${this.readonly ? '' : html`<button
        data-action="templates"
        part="toolbar-button toolbar-button-templates"
        title=${t('toolbar.templates')}
        @click=${this._onTemplates}
      >
        <svg viewBox="0 0 24 24">
          <rect x="3" y="3" width="7" height="7" rx="1"/>
          <rect x="14" y="3" width="7" height="7" rx="1"/>
          <rect x="3" y="14" width="7" height="7" rx="1"/>
          <rect x="14" y="14" width="7" height="7" rx="1"/>
        </svg>
        ${t('toolbar.templates')}
      </button>`}

      ${this.history && !this.readonly ? html`<button
        data-action="history"
        part="toolbar-button toolbar-button-history"
        @click=${this._onHistory}
      >
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9"/>
          <polyline points="12 7 12 12 15 14"/>
        </svg>
        ${t('toolbar.history')}
      </button>` : ''}

      <button part="toolbar-button toolbar-button-preview" @click=${this._onPreview}>
        <svg viewBox="0 0 24 24">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
        ${t('toolbar.preview')}
      </button>

      <div class="export-wrapper">
        <button
          class="primary"
          part="toolbar-button toolbar-button-export"
          aria-haspopup="menu"
          aria-expanded=${this._exportMenuOpen}
          @click=${this._toggleExportMenu}
        >
          <svg viewBox="0 0 24 24">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          ${t('toolbar.export')}
          <svg viewBox="0 0 24 24" style="width:12px;height:12px;">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>
        ${this._exportMenuOpen ? html`
          <div class="export-menu" role="menu" aria-label=${t('toolbar.export-format')}>
            <button role="menuitem" @click=${this._onExportHtml}>${t('toolbar.export-html')}</button>
            <button role="menuitem" @click=${this._onExportMjml}>${t('toolbar.export-mjml')}</button>
            <button role="menuitem" @click=${this._onExportJson}>${t('toolbar.export-json')}</button>
          </div>
        ` : ''}
      </div>
      </div>
    `;
  }

  private _onUndo() {
    this.dispatchEvent(new CustomEvent('toolbar-undo', {
      bubbles: true,
      composed: true,
    }));
  }

  private _onRedo() {
    this.dispatchEvent(new CustomEvent('toolbar-redo', {
      bubbles: true,
      composed: true,
    }));
  }

  private _onDeviceChange(device: 'desktop' | 'tablet' | 'mobile') {
    this.device = device;
    this.dispatchEvent(new CustomEvent('toolbar-device', {
      detail: { device },
      bubbles: true,
      composed: true,
    }));
  }

  private _onFullscreen() {
    this.dispatchEvent(new CustomEvent('toolbar-fullscreen', {
      bubbles: true,
      composed: true,
    }));
  }

  private _onPreview() {
    this.dispatchEvent(new CustomEvent('pigeon:preview', {
      bubbles: true,
      composed: true,
    }));
  }

  private _onTemplates() {
    this.dispatchEvent(new CustomEvent('toolbar-templates', {
      bubbles: true,
      composed: true,
    }));
  }

  private _onHistory() {
    this.dispatchEvent(new CustomEvent('toolbar-history', {
      bubbles: true,
      composed: true,
    }));
  }

  private _toggleExportMenu() {
    this._exportMenuOpen = !this._exportMenuOpen;
    if (this._exportMenuOpen) {
      this.dispatchEvent(new CustomEvent('toolbar-export', {
        bubbles: true,
        composed: true,
      }));
    }
  }

  private _onExportHtml() {
    this._exportMenuOpen = false;
    this.dispatchEvent(new CustomEvent('pigeon:export-html', {
      bubbles: true,
      composed: true,
    }));
  }

  private _onExportMjml() {
    this._exportMenuOpen = false;
    this.dispatchEvent(new CustomEvent('pigeon:export-mjml', {
      bubbles: true,
      composed: true,
    }));
  }

  private _onExportJson() {
    this._exportMenuOpen = false;
    this.dispatchEvent(new CustomEvent('pigeon:export-json', {
      bubbles: true,
      composed: true,
    }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'pigeon-toolbar': PigeonToolbar;
  }
}
