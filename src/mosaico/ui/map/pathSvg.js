/** Camino en zigzag que une los 25 niveles; el tramo ya recorrido (hasta `done`) va iluminado. */
export function pathSvg(done) {
  const pts = Array.from({ length: 25 }, (_, i) => { const r = Math.floor(i / 5), c = r % 2 ? 4 - (i % 5) : i % 5; return [(c + 0.5) * 20, (r + 0.5) * 20]; });
  const d = (list) => list.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
  const lit = pts.slice(0, done + 1);
  return `<svg class="mz-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d(pts)}" class="all"/>${lit.length > 1 ? `<path d="${d(lit)}" class="lit"/>` : ''}</svg>`;
}
