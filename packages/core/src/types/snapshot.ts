import type { PigeonDocument } from './document.js';

/** A saved version of the document. */
export interface Snapshot {
  id: string;
  document: PigeonDocument;
  /** ISO-8601 timestamp. */
  createdAt: string;
}

/**
 * Pluggable persistence for version history. One storage holds the versions of
 * one document, and decides how many of them to keep.
 */
export interface SnapshotStorage {
  /** The versions, in any order. Leave out the documents if they are costly to load. */
  list(): Promise<Omit<Snapshot, 'document'>[]>;
  get(id: string): Promise<Snapshot | null>;
  save(snapshot: Snapshot): Promise<void>;
}
