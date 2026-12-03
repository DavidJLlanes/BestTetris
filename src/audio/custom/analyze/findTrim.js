/** Umbral de silencio: -50 dB. */
const QUIET = 10 ** (-50 / 20);

/**
 * Segundos donde empieza y acaba de verdad la música, sin el silencio que los MP3 y muchas
 * canciones llevan al principio y al final. Así el juego encadena sin huecos.
 */
export function findTrim(x, rate) {
  let a = 0, b = x.length - 1;
  while (a < b && Math.abs(x[a]) < QUIET) a++;
  while (b > a && Math.abs(x[b]) < QUIET) b--;
  const start = Math.max(0, a / rate - 0.01);
  const end = Math.min(x.length / rate, (b + 1) / rate + 0.05);
  return { start: +start.toFixed(3), end: +end.toFixed(3) };
}
