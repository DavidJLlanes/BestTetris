import { custom } from './state.js';

/** Mete una canción guardada en memoria con su dirección local (la anterior del hueco se libera luego). */
export function register(rec) {
  const old = custom.byId.get(rec.id);
  const { blob, ...meta } = rec;
  custom.byId.set(rec.id, { ...meta, url: URL.createObjectURL(blob) });
  if (old) release(old);
}

/** Libera la dirección local cuando ya no puede estar sonando (tras el fundido). */
export function release(entry) {
  setTimeout(() => URL.revokeObjectURL(entry.url), 6000);
}
