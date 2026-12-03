/**
 * Afina el periodo (en pasos de la envolvente, con decimales) y la fase sobre toda la canción: con un
 * tempo redondeado a 10 ms el pulso se desfasaría en un minuto. Prueba periodos cercanos y se queda
 * con el que hace caer más golpes en sus tiempos (±10 ms).
 */
export function refineBeat(env, from, lag) {
  let best = { score: -1, period: lag, phase: 0 };
  for (let p = lag - 1.2; p <= lag + 1.2; p += 0.02) {
    for (let ph = 0; ph < p; ph += 1) {
      let s = 0;
      for (let t = from + ph; t < env.length - 1; t += p) { const i = Math.round(t); s += Math.max(env[i - 1] || 0, env[i], env[i + 1]); }
      if (s > best.score) best = { score: s, period: p, phase: from + ph };
    }
  }
  return best;
}
