import { aliveDrones } from './aliveDrones.js';
import { killDrone } from './killDrone.js';
import { invaderPos } from './invaderPos.js';

/** Cada línea completa lanza un barrido que derriba la fila de drones más baja (n líneas, n filas). */
export function sweepFleet(g, lines) {
  const f = g.custom.fleet;
  for (let i = 0; i < lines; i++) {
    const alive = aliveDrones(f);
    if (!alive.length) return;
    const low = Math.max(...alive.map((d) => d.r));
    const row = alive.filter((d) => d.r === low);
    g.emit('sweep', { y: invaderPos(f, row[0]).y, count: row.length });
    for (const d of row) killDrone(g, d, 'sweep');
  }
}
