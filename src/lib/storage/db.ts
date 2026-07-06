import Dexie, { type EntityTable } from "dexie";

export interface MdDocument {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

/**
 * IndexedDB store. Dexie opens the underlying database lazily on the first
 * query, so simply importing this module never touches storage; we only run
 * queries once the user has granted consent.
 */
const db = new Dexie("md-doctor") as Dexie & {
  documents: EntityTable<MdDocument, "id">;
};

db.version(1).stores({
  documents: "id, updatedAt, title",
});

export function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `doc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

export async function putDocument(doc: MdDocument): Promise<void> {
  await db.documents.put(doc);
}

export async function deleteDocument(id: string): Promise<void> {
  await db.documents.delete(id);
}

export async function listDocuments(): Promise<MdDocument[]> {
  return db.documents.orderBy("updatedAt").reverse().toArray();
}

export async function clearAllDocuments(): Promise<void> {
  await db.documents.clear();
}

export { db };
