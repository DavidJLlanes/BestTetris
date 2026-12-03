import { TRACKS } from '../../config/music/tracks/index.js';
import { custom } from './state.js';
import { importSong } from './importSong.js';
import { emitCustomChange } from './changes.js';
import { askPersist } from './persist.js';

/**
 * Varias canciones para una lista, ordenadas por nombre: rellenan primero los huecos que aún tienen
 * la original y después, si sobran, sustituyen las propias por orden. Avisa del progreso.
 * Devuelve { done, failed: [{ name, why }], extra }.
 */
export async function importMany(listId, files, onStep = () => {}) {
  const slots = TRACKS.filter((t) => t.list === listId);
  const sorted = [...files].sort((a, b) => a.name.localeCompare(b.name, 'es', { numeric: true }));
  const free = [...slots.filter((t) => !custom.byId.has(t.id)), ...slots.filter((t) => custom.byId.has(t.id))];
  const result = { done: 0, failed: [], extra: Math.max(0, sorted.length - slots.length) };
  askPersist();
  for (const [i, file] of sorted.slice(0, slots.length).entries()) {
    onStep(i, file.name);
    const slot = free[result.done] || free[free.length - 1];
    const why = await importSong(slot, file);
    if (why) result.failed.push({ name: file.name, why }); else result.done++;
    emitCustomChange();
  }
  return result;
}
