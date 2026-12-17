"use client";

/**
 * Tiny IndexedDB key/value store. IndexedDB is used instead of localStorage
 * because brand photos are stored as data URLs and can exceed 5 MB.
 * Falls back to memory when IndexedDB is blocked (for example in private mode).
 */

const DB_NAME = "remix-studio";
const DB_VERSION = 1;
const STORE = "kv";

const memory = new Map<string, unknown>();
let dbPromise: Promise<IDBDatabase | null> | null = null;

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === "undefined") return Promise.resolve(null);
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });

  return dbPromise;
}

async function withStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T | null> {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE, mode);
      const request = run(tx.objectStore(STORE));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function readLocal<T>(key: string): Promise<T | null> {
  const value = await withStore<T>("readonly", (store) => store.get(key));
  if (value !== null && value !== undefined) return value;
  return (memory.get(key) as T | undefined) ?? null;
}

export async function writeLocal<T>(key: string, value: T): Promise<void> {
  memory.set(key, value);
  await withStore("readwrite", (store) => store.put(value, key));
}

export async function removeLocal(key: string): Promise<void> {
  memory.delete(key);
  await withStore("readwrite", (store) => store.delete(key));
}
