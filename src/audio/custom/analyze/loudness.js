import { biquad } from './biquad.js';

/**
 * Sonoridad integrada aproximada en LUFS (como EBU R128: ponderación K, suma de canales, bloques de
 * 400 ms y puertas de -70 y -10). Es la misma medida con la que se igualaron las canciones originales.
 */
export function loudness(channels, rate) {
  const size = Math.round(rate * 0.4), hop = Math.round(size / 4), blocks = [];
  channels.forEach((x) => {
    const k = biquad(biquad(x, rate, { type: 'highshelf', f0: 1681, db: 4 }), rate, { type: 'highpass', f0: 38, q: 0.5 });
    for (let b = 0, s = 0; s + size <= k.length; s += hop, b++) {
      let sum = 0;
      for (let i = s; i < s + size; i++) sum += k[i] * k[i];
      blocks[b] = (blocks[b] || 0) + sum / size;
    }
  });
  const lufs = (p) => -0.691 + 10 * Math.log10(p);
  const mean = (a) => a.reduce((m, v) => m + v, 0) / a.length;
  const abs = blocks.filter((p) => lufs(p) > -70);
  if (!abs.length) return -Infinity;
  const rel = lufs(mean(abs)) - 10;
  const gated = abs.filter((p) => lufs(p) > rel);
  return lufs(mean(gated.length ? gated : abs));
}
