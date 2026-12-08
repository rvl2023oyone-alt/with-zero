import { PortfolioFolder } from '../types';

const DB_NAME = 'PortfolioAppDB';
const DB_VERSION = 1;
const STORE_NAME = 'portfolio_folders';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Saves folders reliably into IndexedDB (handles large Base64 files/videos without 5MB limits)
 */
export async function saveFoldersToIndexedDB(folders: PortfolioFolder[]): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    // Clear and re-add all current folders
    store.clear();
    folders.forEach((folder) => {
      store.put(folder);
    });

    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    console.warn('IndexedDB save warning:', err);
  }
}

/**
 * Loads all saved custom and default portfolio folders from IndexedDB
 */
export async function loadFoldersFromIndexedDB(): Promise<PortfolioFolder[] | null> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const request = store.getAll();

    return new Promise((resolve, reject) => {
      request.onsuccess = () => {
        const result = request.result;
        if (Array.isArray(result) && result.length > 0) {
          resolve(result as PortfolioFolder[]);
        } else {
          resolve(null);
        }
      };
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.warn('IndexedDB load warning:', err);
    return null;
  }
}

/**
 * Safely saves to localStorage with QuotaExceeded fallback handling
 */
export function safeSaveToLocalStorage(key: string, data: any): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn(`localStorage quota exceeded for ${key}, relying on IndexedDB.`, e);
  }
}
