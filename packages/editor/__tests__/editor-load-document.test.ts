import { describe, it, expect } from 'vitest';
import { createDefaultDocument } from '@lit-pigeon/core';
import '../src/editor.js';
import type { PigeonEditor } from '../src/editor.js';

describe('loadDocument', () => {
  it('loads the given document when config.doc set the first one', async () => {
    const editor = document.createElement('pigeon-editor') as PigeonEditor;
    editor.config = { doc: createDefaultDocument('First') };
    document.body.appendChild(editor);
    await editor.updateComplete;
    expect(editor.getDocument().metadata.name).toBe('First');

    editor.loadDocument(createDefaultDocument('From the method'));
    expect(editor.getDocument().metadata.name).toBe('From the method');
    editor.document = createDefaultDocument('From the property');
    await editor.updateComplete;
    expect(editor.getDocument().metadata.name).toBe('From the property');
    editor.remove();
  });

  it('keeps undo after the host replaced config.plugins', async () => {
    const editor = document.createElement('pigeon-editor') as PigeonEditor;
    document.body.appendChild(editor);
    await editor.updateComplete;
    editor.config = { plugins: [] };
    editor.loadDocument(createDefaultDocument('Loaded'));
    editor.applyDocument(createDefaultDocument('Edited'));
    expect(editor.undo()).toBe(true);
    expect(editor.getDocument().metadata.name).toBe('Loaded');
    editor.remove();
  });
});
