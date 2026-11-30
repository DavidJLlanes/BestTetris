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

/** Plataformas: saltos con muelle, polvo al aterrizar, la estrella alcanzada y la que se apaga. */
export function climbReactions() {
  on('heroJump', ({ x }) => playSfx('cJump', { pan: pan(x) }));
  on('heroLand', ({ x, y, kind }) => {
    playSfx('cLand', { pan: pan(x) });
    if (!app.settings.calm) spawnParticles(x + 0.5, y - HIDDEN + 1, '#b9ffe4', kind === 'fall' ? 7 : 4, { speed: 2.5, vy: -1.5, life: 0.35, size: 1.8 });
  });
  on('heroBump', ({ x, y }) => { playSfx('cJump', { pan: pan(x) }); spawnParticles(x + 0.5, y - HIDDEN + 1, '#3dffb0', 6, { speed: 3, life: 0.4, size: 2 }); });
  on('starReach', ({ x, y, points, count }) => {
    spawnParticles(x + 0.5, y - HIDDEN + 0.5, '#ffd34f', app.settings.calm ? 6 : 28, { speed: 8, life: 0.8, size: 3 });
    fx.rings.push({ x: x + 0.5, y: y - HIDDEN + 0.5, w: 2.6, color: '#ffd34f', t: 0, life: 0.6 });
    fx.levelFlash = Math.max(fx.levelFlash, 0.45);
    playSfx('cStar');
    floatText(count > 1 ? `ESTRELLA ${count}` : '¡ESTRELLA!', `+${fmt(points)}`, '#ffd34f', 1);
    rumble(0.6, 160);
    vibrate([20, 30, 20]);
  });
  on('starFade', ({ x, y, rows = 1 }) => {
    spawnParticles(x + 0.5, y - HIDDEN + 0.5, '#ff7b3d', 12, { speed: 4, life: 0.6, size: 2.4 });
    playSfx('cFade');
    floatText('SE APAGÓ LA ESTRELLA', rows > 1 ? `suben ${rows} filas` : 'sube una fila', '#ff7b3d', 0.85);
    impact(6, app.settings.shake);
    rumble(0.7, 180);
  });
}
