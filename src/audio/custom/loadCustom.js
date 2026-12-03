import { custom } from './state.js';
import { dbAllSongs } from './db/songsDb.js';
import { register } from './register.js';
import { emitCustomChange } from './changes.js';

/** Al arrancar: lee la música propia del dispositivo. Si algo falla, suenan las originales. */
export async function loadCustom() {
  try { (await dbAllSongs()).forEach(register); } catch { /* sin base de datos: solo las originales */ }
  custom.ready = true;
  emitCustomChange();
}
