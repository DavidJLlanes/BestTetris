/** Número entero entre 0 y max; cualquier otra cosa (texto, NaN, negativo) vale 0. */
export const cleanCount = (v, max = 1e9) => (Number.isFinite(v) ? Math.min(max, Math.max(0, Math.floor(v))) : 0);
