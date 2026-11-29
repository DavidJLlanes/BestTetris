import { INVASION, waveRows } from './config.js';

/** Forma una oleada nueva arriba del todo. Cada fila tiene su clase de dron (forma y color). */
export function newWave(g) {
  const c = g.custom;
  c.wave = (c.wave || 0) + 1;
  const rows = waveRows(c.wave), drones = [];
  for (let r = 0; r < rows; r++) for (let col = 0; col < INVASION.cols; col++) drones.push({ c: col, r, kind: r % 3, alive: true, hit: 0 });
  const width = (INVASION.cols - 1) * INVASION.gapX + 1;
  c.fleet = { x: (10 - width) / 2, y: INVASION.startY - rows * 0.6, dir: g.random() < 0.5 ? -1 : 1, drones, t: 0, enter: 0 };
  c.bombTimer = INVASION.bombEvery;
  g.emit('wave', { wave: c.wave });
}
