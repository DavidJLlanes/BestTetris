import { onsetEnvelope } from './onsetEnvelope.js';
import { refineBeat } from './refineBeat.js';

/**
 * Tempo (BPM) y primer tiempo aproximados, para que el tablero lata con la canción como con las
 * originales. Busca el periodo que más se repite (autocorrelación) entre 80 y 180 BPM, lo afina
 * sobre toda la canción y busca dónde caen los golpes. Sin un ritmo claro devuelve bpm null (sin pulso).
 */
export function estimateBeat(x, rate, from = 0) {
  const { env, step: ENV_STEP } = onsetEnvelope(x, rate);
  const s0 = Math.floor(from / ENV_STEP), len = Math.min(env.length - s0, Math.round(120 / ENV_STEP));
  if (len < 400) return { bpm: null, beat: 0 };
  const seg = env.subarray(s0, s0 + len);
  let best = 0, bestLag = 0, total = 0;
  for (let i = 0; i < len; i++) total += seg[i] * seg[i];
  const ac = (lag) => { let c = 0; for (let i = 0; i + lag < len; i++) c += seg[i] * seg[i + lag]; return c; };
  for (let lag = Math.floor(60 / 180 / ENV_STEP); lag <= Math.ceil(60 / 80 / ENV_STEP); lag++) {
    // el tempo de verdad se repite a 2, 3 y 4 tiempos y a medio tiempo; los falsos (3/4, 4/3) no
    let c = ac(lag) + ac(2 * lag) + ac(3 * lag) + ac(4 * lag) + ac(Math.round(lag / 2));
    c *= 1 - Math.abs(60 / (lag * ENV_STEP) - 125) / 400; // a igualdad, el tempo típico del baile
    if (c > best) { best = c; bestLag = lag; }
  }
  best /= 5;
  if (!bestLag || best < total * 0.15) return { bpm: null, beat: 0 };
  const { period, phase } = refineBeat(env, s0, bestLag);
  const secs = period * ENV_STEP;
  return { bpm: +(60 / secs).toFixed(2), beat: +((phase * ENV_STEP) % secs).toFixed(3) };
}
