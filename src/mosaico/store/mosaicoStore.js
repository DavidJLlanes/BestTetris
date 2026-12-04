import { load, save, onReplace } from '../../storage/store.js';
import { cleanMosaico } from './clean/cleanMosaico.js';

const KEY = 'mosaico';
let cache = null;
onReplace(() => { cache = null; }); // al traer el progreso de la cuenta

/**
 * Progreso de Mosaico: solo marcas y contadores que crecen (así se fusiona bien entre dispositivos).
 * Se limpia al leerlo: puede venir de una copia importada o de la cuenta.
 */
export function getMosaico() {
  if (!cache) cache = cleanMosaico(load(KEY, null));
  return cache;
}

/** Guarda el progreso (después de cambiar lo que devuelve getMosaico). */
export function saveMosaico() { save(KEY, getMosaico()); }
