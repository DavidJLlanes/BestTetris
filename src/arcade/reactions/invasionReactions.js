import { on } from '../../app/bus.js';
import { app } from '../../app/state.js';
import { HIDDEN } from '../../config/board.js';
import { spawnParticles } from '../../effects/spawnParticles.js';
import { floatText } from '../../effects/floatText.js';
import { impact } from '../../effects/impact.js';
import { fx } from '../../effects/state.js';
import { playSfx } from '../../audio/index.js';
import { rumble } from '../../input/gamepad/rumble.js';
import { vibrate } from '../../input/haptics.js';
import { DRONE_ART } from '../invasion/droneArt.js';

const pan = (x) => (x - 5) / 5;
let steps = 0;

/** Invasión: disparos, drones que estallan, barridos de las líneas, escudo y oleadas. */
export function invasionReactions() {
  on('shot', ({ x }) => playSfx('aShot', { pan: pan(x) }));
  on('droneDown', ({ x, y, kind, by }) => {
    const color = DRONE_ART[kind].color, calm = app.settings.calm;
    spawnParticles(x, y - HIDDEN, color, calm ? 4 : 14, { speed: 7, life: 0.6, size: 2.6 });
    if (!calm) spawnParticles(x, y - HIDDEN, '#ffffff', 5, { speed: 3, life: 0.35, size: 2 });
    if (by === 'shot') playSfx('aDrone', { pan: pan(x), kind });
    rumble(0.3, 50);
  });
  on('fleetStep', () => playSfx('aStep', { n: steps++ }));
  on('sweep', ({ y }) => {
    playSfx('aSweep');
    fx.sweeps.push({ y: y - HIDDEN - 0.5, color: '#ff3fd2', t: 0, life: 0.5 });
    impact(5, app.settings.shake);
    vibrate(20);
  });
  on('bombDrop', ({ x }) => playSfx('aBombDrop', { pan: pan(x) }));
  on('bombBlocked', ({ x, y }) => {
    playSfx('aShield', { pan: pan(x) });
    spawnParticles(x, y - HIDDEN, '#46e6ff', 8, { speed: 5, life: 0.4, size: 2 });
    fx.rings.push({ x, y: y - HIDDEN + 0.2, w: 1, color: '#46e6ff', t: 0, life: 0.3 });
  });
  on('bombHit', ({ x, y }) => {
    playSfx('garbage');
    spawnParticles(x + 0.5, Math.max(0, y - HIDDEN) + 0.5, '#ff3355', 10, { speed: 6, life: 0.5, size: 2.5 });
    impact(4, app.settings.shake);
  });
  on('droneLand', ({ x, y }) => {
    playSfx('bomb');
    spawnParticles(x + 0.5, Math.max(0, y - HIDDEN) + 0.5, '#ff3355', 16, { speed: 7, life: 0.6, size: 3 });
    floatText('¡ATERRIZAJE!', 'un dron se hace roca', '#ff3355', 0.8);
    impact(8, app.settings.shake);
    rumble(0.8, 220);
    vibrate([30, 20, 30]);
  });
  on('waveClear', ({ wave, bonus }) => {
    playSfx('aWave');
    floatText(`OLEADA ${wave} SUPERADA`, `+${bonus.toLocaleString('es-ES')}`, '#ff3fd2', 0.9);
    fx.levelFlash = Math.max(fx.levelFlash, 0.5);
  });
  on('gameStart', () => { steps = 0; });
}
