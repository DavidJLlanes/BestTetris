const PHASE = { intro: 0, play: 0, shop: 1, over: 2, won: 2 };

/**
 * Cuánto ha avanzado una partida de Fortuna, para elegir entre dos copias al juntar dispositivos.
 * Si son la misma partida (mismo inicio) gana la más avanzada: abrir la tienda en el dispositivo
 * viejo no puede devolver a la vida una partida perdida en el otro. Si no, la que empezó después.
 */
export function fortunaRunOrder(r) {
  if (!r) return [-1, -1, -1];
  return [r.started || 0, (r.sala || 0) * 10 + (r.ronda || 0) * 3 + (PHASE[r.phase] ?? 0), r.saved || 0];
}

/** ¿Va `a` por delante de `b`? (compara inicio, avance y última vez guardada, en ese orden). */
export function runAhead(a, b) {
  const x = fortunaRunOrder(a), y = fortunaRunOrder(b);
  for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return true;
}
