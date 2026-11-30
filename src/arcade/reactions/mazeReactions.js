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

const pan = (x) => (x - 4.5) / 5;
const fmt = (n) => n.toLocaleString('es-ES');
let steps = 0;

/** Laberinto: pasos, fantasmas que llegan y se disuelven, golpes al explorador y la salida encontrada. */
export function mazeReactions() {
  on('explorerStep', ({ x }) => playSfx('mStep', { n: steps++, pan: pan(x) }));
  on('explorerFall', ({ x, y }) => { playSfx('mFall'); spawnParticles(x + 0.5, y - HIDDEN + 0.2, '#3dffb0', 5, { speed: 3, life: 0.35, size: 2 }); });
  on('ghostSpawn', ({ x }) => playSfx('mGhost', { pan: pan(x) }));
  on('ghostBurst', ({ ghosts, by, points }) => {
    const calm = app.settings.calm;
    for (const h of ghosts) {
      spawnParticles(h.x, h.y - HIDDEN, '#b06bff', calm ? 3 : 14, { speed: 6, life: 0.6, size: 2.6 });
      fx.rings.push({ x: h.x, y: h.y - HIDDEN, w: 1.2, color: '#b06bff', t: 0, life: 0.4 });
    }
    playSfx('mBurst', { n: ghosts.length });
    rumble(0.35, 60);
    if (by === 'line') floatText(ghosts.length > 1 ? `${ghosts.length} FANTASMAS FUERA` : 'FANTASMA FUERA', `+${fmt(points)}`, '#b06bff', 0.75, 1.5);
  });
  on('explorerHit', ({ x, y, lives }) => {
    spawnParticles(x, y - HIDDEN, '#ff3355', 14, { speed: 6, life: 0.6, size: 2.6 });
    playSfx('mHit');
    floatText(lives > 0 ? '¡TE HAN ALCANZADO!' : 'SIN FAROLILLOS', lives > 0 ? `quedan ${lives}` : '', '#ff3355', 0.85);
    impact(7, app.settings.shake);
    rumble(0.8, 200);
    vibrate([30, 20, 30]);
  });
  on('gateReach', ({ x, y, points, gate }) => {
    spawnParticles(x + 0.5, y - HIDDEN + 0.5, '#3dffb0', app.settings.calm ? 6 : 26, { speed: 8, life: 0.8, size: 3 });
    fx.rings.push({ x: x + 0.5, y: y - HIDDEN + 0.5, w: 2.4, color: '#3dffb0', t: 0, life: 0.6 });
    fx.levelFlash = Math.max(fx.levelFlash, 0.45);
    playSfx('mGate');
    floatText(`¡SALIDA ${gate}!`, `+${fmt(points)} · otra salida más arriba`, '#3dffb0', 1);
    rumble(0.6, 160);
    vibrate([20, 30, 20]);
  });
  on('exitMove', () => {
    const e = app.game && app.game.custom.exit;
    if (e) fx.rings.push({ x: e.x + 0.5, y: e.y - HIDDEN + 0.5, w: 2, color: '#ffd34f', t: 0, life: 0.6 });
    playSfx('cTick');
    floatText('LA SALIDA SE MUEVE', 'quedó encerrada · búscala en su sitio nuevo', '#ffd34f', 0.9);
  });
  on('gameStart', () => { steps = 0; });
}
