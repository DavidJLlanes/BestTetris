import { load, save, onReplace } from '../../storage/store.js';

const KEY = 'mosaico';
let cache = null;
onReplace(() => { cache = null; }); // al traer el progreso de la cuenta

/** Progreso de Mosaico: solo marcas y contadores que crecen (así se fusiona bien entre dispositivos). */
export function getMosaico() {
  if (!cache) cache = { best: {}, stats: {}, ...(load(KEY, null) || {}) };
  return cache;
}

/** Guarda el progreso (después de cambiar lo que devuelve getMosaico). */
export function saveMosaico() { save(KEY, getMosaico()); }
