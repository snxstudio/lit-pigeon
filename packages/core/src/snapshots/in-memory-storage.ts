import type { Snapshot, SnapshotStorage } from '../types/snapshot.js';

/** Default `SnapshotStorage` — per-process, keeps the 50 newest versions. */
export class InMemorySnapshotStorage implements SnapshotStorage {
  private _snapshots: Snapshot[] = [];

  async list(): Promise<Omit<Snapshot, 'document'>[]> {
    return this._snapshots.map(({ id, createdAt }) => ({ id, createdAt }));
  }

  async get(id: string): Promise<Snapshot | null> {
    return structuredClone(this._snapshots.find((s) => s.id === id) ?? null);
  }

  async save(snapshot: Snapshot): Promise<void> {
    this._snapshots = [...this._snapshots, structuredClone(snapshot)].slice(-50);
  }
}
