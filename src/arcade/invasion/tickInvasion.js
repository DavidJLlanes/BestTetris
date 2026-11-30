import { linesDelta } from '../shared/linesDelta.js';
import { INVASION } from './config.js';
import { aliveDrones } from './aliveDrones.js';
import { newWave } from './newWave.js';
import { moveFleet } from './moveFleet.js';
import { landDrones } from './landDrones.js';
import { tickShots } from './tickShots.js';
import { dropBombs } from './dropBombs.js';
import { tickBombs } from './tickBombs.js';
import { sweepFleet } from './sweepFleet.js';

/** Un paso de Invasión: flota, disparos, bombas, barridos de las líneas y oleadas nuevas. */
export function tickInvasion(g, dt) {
  const c = g.custom;
  const lines = linesDelta(g);
  if (lines > 0) sweepFleet(g, lines);
  tickShots(g, dt);
  if (c.pause > 0) { c.pause -= dt; if (c.pause <= 0) newWave(g); return; }
  if (!aliveDrones(c.fleet).length) {
    const bonus = INVASION.waveBonus * c.wave; // sin multiplicar por nivel: oleada y nivel suben juntos y los puntos se disparaban
    g.score += bonus;
    g.stats.waves = c.wave;
    g.emit('waveClear', { wave: c.wave, bonus });
    c.pause = INVASION.nextWave;
    c.bombs = [];
    return;
  }
  if (g.clearing) return; // durante la limpieza la flota espera
  moveFleet(g, dt);
  landDrones(g); if (g.over) return;
  dropBombs(g, dt);
  tickBombs(g, dt);
}
