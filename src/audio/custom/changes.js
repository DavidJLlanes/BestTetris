const fns = new Set();

/** Avisa cuando cambia la música propia (importar, quitar, restaurar, terminar de cargar). */
export function onCustomChange(fn) { fns.add(fn); return () => fns.delete(fn); }
export function emitCustomChange() { fns.forEach((fn) => fn()); }
