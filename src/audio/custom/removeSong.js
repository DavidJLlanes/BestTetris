import { custom } from './state.js';
import { dbDeleteSong, dbClearSongs } from './db/songsDb.js';
import { release } from './register.js';
import { emitCustomChange } from './changes.js';

/** Quita una canción propia: en su hueco vuelve a sonar la original. */
export async function removeSong(id) {
  const c = custom.byId.get(id);
  if (!c) return;
  await dbDeleteSong(id);
  custom.byId.delete(id);
  release(c);
  emitCustomChange();
}

/** Restaurar la música original: borra todas las propias del dispositivo. */
export async function restoreOriginal() {
  await dbClearSongs();
  custom.byId.forEach(release);
  custom.byId.clear();
  emitCustomChange();
}
