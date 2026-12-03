import { describe, it, expect } from 'vitest';
import { createDefaultDocument } from '@lit-pigeon/core';
import '../src/editor.js';
import type { PigeonEditor } from '../src/editor.js';

describe('applyDocument', () => {
  it('replaces the document as one step that undo and redo reverse', async () => {
    const editor = document.createElement('pigeon-editor') as PigeonEditor;
    document.body.appendChild(editor);
    await editor.updateComplete;
    const before = editor.getDocument();
    let changes = 0;
    editor.addEventListener('pigeon:change', () => changes++);

    editor.applyDocument(createDefaultDocument('From the agent'));
    expect(editor.getDocument().metadata.name).toBe('From the agent');
    expect(changes).toBe(1);

    expect(editor.undo()).toBe(true);
    expect(editor.getDocument().metadata.name).toBe(before.metadata.name);
    expect(editor.redo()).toBe(true);
    expect(editor.getDocument().metadata.name).toBe('From the agent');
    editor.remove();
  });
});
