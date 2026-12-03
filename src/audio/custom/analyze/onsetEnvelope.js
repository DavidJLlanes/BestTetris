/**
 * Cuánto sube la energía cada ~10 ms (solo subidas): los golpes del ritmo destacan como picos.
 * Devuelve la envolvente y la duración exacta de cada paso en segundos.
 */
export function onsetEnvelope(x, rate) {
  const hop = Math.round(rate * 0.01), n = Math.floor(x.length / hop), env = new Float32Array(n);
  let prev = 0;
  for (let f = 0; f < n; f++) {
    let e = 0;
    for (let i = f * hop; i < (f + 1) * hop; i++) e += x[i] * x[i];
    e = Math.sqrt(e / hop);
    env[f] = Math.max(0, e - prev);
    prev = e;
  }
  return { env, step: hop / rate };
}
