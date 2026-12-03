import { openDb, SONG_STORE } from './openDb.js';

/** Hace una operación en el almacén de canciones y espera a que la transacción termine. */
export async function run(mode, fn) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SONG_STORE, mode);
    const req = fn(tx.objectStore(SONG_STORE));
    tx.oncomplete = () => resolve(req ? req.result : undefined);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('No se pudo guardar (¿falta espacio?)'));
  });
}
