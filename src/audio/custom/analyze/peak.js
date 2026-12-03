/** Pico más alto de todos los canales (0..1+). */
export function peak(channels) {
  let p = 0;
  channels.forEach((x) => { for (let i = 0; i < x.length; i++) { const v = Math.abs(x[i]); if (v > p) p = v; } });
  return p;
}
