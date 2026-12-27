import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type {
  FontDefinition,
  PigeonDocument,
  Renderer,
  Snapshot,
  SnapshotStorage,
} from '@lit-pigeon/core';
import { t } from '../../i18n/index.js';

/**
 * `<pigeon-version-history>` — dialog for previewing and restoring saved versions.
 *
 * @element pigeon-version-history
 * @fires history-restore - `{ document: PigeonDocument }` when a version is restored.
 * @fires history-close - When the dialog closes.
 */
@customElement('pigeon-version-history')
export class PigeonVersionHistory extends LitElement {
  @property({ attribute: false })
  storage!: SnapshotStorage;

  @property({ attribute: false })
  renderer?: Renderer;

  @property({ attribute: false })
  documentToMjml?: (doc: PigeonDocument, options?: { fonts?: FontDefinition[] }) => string;

  @property({ attribute: false })
  fonts: FontDefinition[] = [];

  /** Undefined until the storage answers. */
  @state() private _snapshots?: Omit<Snapshot, 'document'>[];
  @state() private _failed = false;
  @state() private _previewDoc?: PigeonDocument;

  static styles = css`
    dialog {
      width: 480px; max-width: 92vw; max-height: 85vh;
      padding: 0; border: 0;
      background: var(--pigeon-bg, #fff);
      border-radius: var(--pigeon-radius-lg, 14px);
      box-shadow: var(--pigeon-shadow-lg);
      font-family: var(--pigeon-font);
      color: var(--pigeon-text, #1e293b);
    }
    dialog::backdrop { background: rgb(0 0 0 / 0.45); }
    .header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 16px;
      border-bottom: 1px solid var(--pigeon-border, #e2e8f0);
    }
    h3 { margin: 0; font-size: 16px; font-weight: 600; }
    ul { margin: 0; padding: 8px 16px; list-style: none; }
    li { display: flex; align-items: center; gap: 8px; padding: 8px 0; font-size: 13px; }
    time { flex: 1; }
    p {
      margin: 0; padding: 24px; text-align: center; font-size: 13px;
      color: var(--pigeon-text-secondary, #64748b);
    }
    button {
      height: 32px; padding: 0 14px;
      border: 1px solid var(--pigeon-border, #e2e8f0);
      border-radius: var(--pigeon-radius-sm, 4px);
      background: transparent; color: inherit; cursor: pointer;
      font-family: var(--pigeon-font); font-size: 13px; font-weight: 500;
    }
    button:hover { background: var(--pigeon-surface-hover, #f1f5f9); }
    button:focus-visible { outline: none; box-shadow: var(--pigeon-ring-shadow); }
    .close-btn {
      border: none; padding: 4px 8px;
      color: var(--pigeon-text-secondary, #64748b);
      font-size: 18px; line-height: 1;
    }
  `;

  async firstUpdated() {
    this.renderRoot.querySelector('dialog')!.showModal();
    try {
      const snapshots = await this.storage.list();
      this._snapshots = [...snapshots].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    } catch (error) {
      this._fail(error, 'list');
    }
  }

  render() {
    return html`
      <dialog
        aria-labelledby="history-title"
        @close=${() => this.dispatchEvent(new CustomEvent('history-close'))}
      >
        <div class="header">
          <h3 id="history-title">${t('history.heading')}</h3>
          <button class="close-btn" aria-label=${t('history.close')} @click=${this._close}>&times;</button>
        </div>
        ${this._failed ? html`<p role="alert">${t('history.error')}</p>` : ''}
        ${this._snapshots?.length === 0 ? html`<p>${t('history.empty')}</p>` : ''}
        <ul>
          ${this._snapshots?.map((snapshot) => html`
            <li>
              <time datetime=${snapshot.createdAt}>${new Date(snapshot.createdAt).toLocaleString()}</time>
              ${this.renderer
                ? html`<button data-action="preview" @click=${() => this._preview(snapshot.id)}>
                    ${t('toolbar.preview')}
                  </button>`
                : ''}
              <button data-action="restore" @click=${() => this._restore(snapshot.id)}>${t('history.restore')}</button>
            </li>
          `)}
        </ul>
        <pigeon-preview
          ?open=${!!this._previewDoc}
          .doc=${this._previewDoc}
          .renderer=${this.renderer}
          .documentToMjml=${this.documentToMjml}
          .fonts=${this.fonts}
          @preview-close=${() => (this._previewDoc = undefined)}
        ></pigeon-preview>
      </dialog>
    `;
  }

  private _close() {
    this.renderRoot.querySelector('dialog')!.close();
  }

  private async _preview(id: string) {
    this._previewDoc = await this._load(id);
  }

  private async _restore(id: string) {
    const document = await this._load(id);
    // The user may have closed the dialog while the version was loading.
    if (!document || !this.isConnected) return;
    this.dispatchEvent(new CustomEvent('history-restore', { detail: { document } }));
    this._close();
  }

  private async _load(id: string): Promise<PigeonDocument | undefined> {
    try {
      const snapshot = await this.storage.get(id);
      if (!snapshot) throw new Error(`Version "${id}" not found`);
      return snapshot.document;
    } catch (error) {
      this._fail(error, 'get');
    }
  }

  private _fail(error: unknown, operation: 'list' | 'get') {
    this._failed = true;
    this.dispatchEvent(new CustomEvent('snapshot-error', {
      detail: { error, operation }, bubbles: true, composed: true,
    }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'pigeon-version-history': PigeonVersionHistory;
  }
}
