/** Base de datos del dispositivo para la música propia. Nunca sale de aquí: ni servidor ni cuentas. */
const NAME = 'besttris-music', STORE = 'songs';
let opening = null;

export function openDb() {
  if (opening) return opening;
  opening = new Promise((resolve, reject) => {
    if (!('indexedDB' in globalThis)) { reject(new Error('Este navegador no permite guardar música')); return; }
    const req = indexedDB.open(NAME, 1);
    req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: 'id' }); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  opening.catch(() => { opening = null; });
  return opening;
}

export const SONG_STORE = STORE;
