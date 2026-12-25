import type { PigeonEditor } from '@lit-pigeon/editor';

// The editor can only preview, in its own panel or in the version history, once it has a renderer.
export function loadRendererOnPreview(editor: PigeonEditor) {
  const loadRenderer = async () => {
    const { MjmlRenderer, documentToMjml } = await import('@lit-pigeon/renderer-mjml');
    editor.renderer = new MjmlRenderer();
    editor.documentToMjml = documentToMjml;
  };
  editor.addEventListener('toolbar-history', loadRenderer, { once: true });
  editor.addEventListener('pigeon:preview', async () => {
    await loadRenderer();
    editor.showPreview();
  }, { once: true });
}
