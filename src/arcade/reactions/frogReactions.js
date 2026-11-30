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

const pan = (x) => (x - 5) / 5;
const fmt = (n) => n.toLocaleString('es-ES');

/** Ranita: saltos con muelle, chapoteo al caer, la orilla alcanzada y las piezas que se deshacen o se petrifican. */
export function frogReactions() {
  on('frogHop', ({ x }) => playSfx('fHop', { pan: pan(x) }));
  on('frogLand', ({ x, y, kind }) => {
    playSfx('fLand', { pan: pan(x) });
    if (!app.settings.calm) spawnParticles(x, y - HIDDEN + 1, kind === 'leaf' ? '#9dffd6' : '#e9ffd8', 4, { speed: 2.5, vy: -1.5, life: 0.35, size: 1.8 });
  });
  on('frogBump', ({ x }) => playSfx('fHop', { pan: pan(x) }));
  on('frogCross', ({ x, points, count, popped }) => {
    const calm = app.settings.calm;
    spawnParticles(x, 0.5, '#3dffb0', calm ? 8 : 30, { speed: 8, life: 0.8, size: 3 });
    popped.forEach((l, i) => { spawnParticles(l.x, l.y - HIDDEN, '#9dffd6', calm ? 2 : 8, { speed: 5, life: 0.5, size: 2.2 }); playSfx('fPop', { i }); });
    fx.rings.push({ x, y: 0.5, w: 3, color: '#3dffb0', t: 0, life: 0.6 });
    fx.levelFlash = Math.max(fx.levelFlash, 0.45);
    playSfx('fCross');
    floatText(count > 1 ? `CRUCE ${count}` : '¡OTRA ORILLA!', `+${fmt(points)}`, '#5cff9d', 1);
    rumble(0.6, 160);
    vibrate([20, 30, 20]);
  });
  on('leafPop', ({ leaves }) => leaves.forEach((l, i) => { spawnParticles(l.x, l.y - HIDDEN, '#9dffd6', app.settings.calm ? 2 : 10, { speed: 5, life: 0.5, size: 2.2 }); playSfx('fPop', { i }); }));
  on('leafStone', ({ cells }) => {
    if (!cells.length) return;
    for (const [x, y] of cells) spawnParticles(x + 0.5, y - HIDDEN + 0.5, '#c9b9a8', app.settings.calm ? 1 : 4, { speed: 3, life: 0.45, size: 2.2 });
    playSfx('fStone', { pan: pan(cells[0][0] + 0.5) });
    impact(3, app.settings.shake);
    vibrate(12);
  });
}
