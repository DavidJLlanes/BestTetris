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

/** Serpiente estelar: chispas doradas al comer, luz al crecer, cortes y choques. */
export function snakeReactions() {
  on('astroEat', ({ x, y, len, points, count }) => {
    const calm = app.settings.calm;
    spawnParticles(x + 0.5, y - HIDDEN + 0.5, '#ffd34f', calm ? 3 : 12, { speed: 6, life: 0.6, size: 2.6 });
    if (!calm) spawnParticles(x + 0.5, y - HIDDEN + 0.5, '#ffffff', 4, { speed: 3, life: 0.4, size: 2 });
    fx.rings.push({ x: x + 0.5, y: y - HIDDEN + 0.5, w: 1.3, color: '#ffd34f', t: 0, life: 0.4 });
    playSfx('sAstro', { len, pan: pan(x) });
    rumble(0.2, 40);
    if (count % 5 === 0) floatText(`${count} ASTROS`, `+${fmt(points)}`, '#ffd34f', 0.75);
  });
  on('snakeGrow', ({ lines, len, points }) => {
    playSfx('sGrow');
    floatText(`+${lines * 2} DE LARGO`, `serpiente de ${len} · +${fmt(points)}`, '#9dff5c', 0.8, 1.5);
  });
  on('snakeCut', ({ cells }) => {
    for (const [x, y] of cells) spawnParticles(x + 0.5, y - HIDDEN + 0.5, '#46e6ff', app.settings.calm ? 1 : 4, { speed: 5, life: 0.5, size: 2.4 });
    playSfx('sCut', { pan: pan(cells[0][0]) });
    impact(3, app.settings.shake);
    vibrate(15);
  });
  on('snakeCrash', ({ cells }) => {
    for (const [x, y] of cells) spawnParticles(x + 0.5, y - HIDDEN + 0.5, '#ff3355', app.settings.calm ? 1 : 5, { speed: 6, life: 0.6, size: 2.6 });
    playSfx('sCrash');
    floatText('¡ENCERRADA!', 'sube una fila', '#ff3355', 0.85);
    impact(7, app.settings.shake);
    rumble(0.8, 220);
    vibrate([30, 20, 30]);
  });
  on('snakeSpawn', ({ x, y }) => {
    playSfx('sSpawn');
    spawnParticles(x + 0.5, y - HIDDEN + 0.5, '#9dff5c', 10, { speed: 4, life: 0.5, size: 2 });
  });
  on('astroExpire', ({ x, y }) => {
    spawnParticles(x + 0.5, y - HIDDEN + 0.5, '#ff7b3d', app.settings.calm ? 4 : 12, { speed: 4, life: 0.5, size: 2 });
    playSfx('mFall');
    floatText('ASTRO APAGADO', 'cae como roca · déjale camino', '#ff7b3d', 0.8, 1.4);
  });
  on('astroLost', ({ x, y }) => spawnParticles(x + 0.5, y - HIDDEN + 0.5, '#ffd34f', 6, { speed: 3, life: 0.4, size: 2 }));
}
