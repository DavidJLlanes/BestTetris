/** Código corto de una semilla para compartirla (base 36, en mayúsculas) y vuelta a número. */
export const seedCode = (seed) => (seed >>> 0).toString(36).toUpperCase();

/** Número de semilla de un código escrito por el jugador, o null si no vale. */
export function parseSeed(code) {
  const c = String(code || '').trim().toLowerCase();
  if (!/^[0-9a-z]{1,7}$/.test(c)) return null;
  const n = parseInt(c, 36);
  return n >= 0 && n < 2 ** 32 ? n : null;
}

/** Código para retar a alguien a la misma partida: semilla, bolsa (índice) y riesgo, p. ej. «K3F9QZ-12». */
export const runCode = (run, bolsaIndex) => `${seedCode(run.seed)}-${bolsaIndex}${run.risk}`;

/** { seed, bi (índice de bolsa), risk } de un código de reto, o null si no vale. */
export function parseRunCode(code) {
  const m = String(code || '').trim().toUpperCase().match(/^([0-9A-Z]{1,7})-(\d)(\d)$/);
  const seed = m && parseSeed(m[1]);
  if (seed === null || !m || +m[3] < 1 || +m[3] > 8) return null;
  return { seed, bi: +m[2], risk: +m[3] };
}
