import { describe, it, expect } from 'vitest';
import { InMemorySnapshotStorage, createDefaultDocument } from '../src/index.js';

const snapshot = (id: string) => ({ id, document: createDefaultDocument(id), createdAt: '' });

describe('InMemorySnapshotStorage', () => {
  it('returns copies, so a caller cannot change a saved version', async () => {
    const storage = new InMemorySnapshotStorage();
    await storage.save(snapshot('a'));
    (await storage.get('a'))!.document.metadata.name = 'Mutated';
    expect((await storage.get('a'))!.document.metadata.name).toBe('a');
    expect(await storage.get('b')).toBeNull();
  });

  it('keeps the 50 newest versions', async () => {
    const storage = new InMemorySnapshotStorage();
    for (let i = 0; i < 52; i++) await storage.save(snapshot(`v${i}`));
    const ids = (await storage.list()).map((s) => s.id);
    expect(ids).toHaveLength(50);
    expect(ids).not.toContain('v1');
    expect(ids).toContain('v51');
  });
});
