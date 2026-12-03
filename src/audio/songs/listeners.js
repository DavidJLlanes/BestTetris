const fns = new Set();

/** Avisa cuando cambia la canción o se pausa/reanuda (para el reproductor de Ajustes). */
export function onSongChange(fn) { fns.add(fn); return () => fns.delete(fn); }
export function emitSongChange() { fns.forEach((fn) => fn()); }
