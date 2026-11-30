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

let chain = 0; // meteoritos seguidos sin que ninguno llegue: la escala sube

/** Lluvia de meteoritos: roca hecha añicos al derribarla, ráfagas con las líneas y el choque contra la pila. */
export function meteorReactions() {
  on('meteorSpawn', ({ x }) => playSfx('mWhistle', { pan: pan(x) }));
  on('meteorShot', ({ x, y, count, salvo }) => {
    const calm = app.settings.calm;
    spawnParticles(x, y - HIDDEN, '#ffb070', calm ? 3 : 12, { speed: 6, life: 0.55, size: 2.6 });
    if (!calm) spawnParticles(x, y - HIDDEN, '#8a6a5c', 6, { speed: 4, life: 0.7, size: 3 });
    fx.rings.push({ x, y: y - HIDDEN, w: 1.2, color: '#46e6ff', t: 0, life: 0.3 });
    if (!salvo) playSfx('mShot', { pan: pan(x) });
    playSfx('mBreak', { pan: pan(x), i: chain++ });
    rumble(0.15, 40);
    if (count % 10 === 0) floatText(`${count} METEORITOS`, '', '#ff7b3d', 0.7);
  });
  on('meteorSalvo', ({ count }) => { playSfx('mSalvo'); floatText(count > 1 ? `RÁFAGA ×${count}` : 'RÁFAGA', '', '#46e6ff', 0.8, 1.4); });
  on('meteorImpact', ({ x, y, broken }) => {
    chain = 0;
    spawnParticles(x, y - HIDDEN, '#ff7b3d', app.settings.calm ? 6 : 22, { speed: 7, vy: -5, life: 0.7, size: 3 });
    for (const [bx, by] of broken) spawnParticles(bx + 0.5, by - HIDDEN + 0.5, '#cfd6e6', 4, { speed: 5, life: 0.5, size: 2.4 });
    fx.rings.push({ x, y: y - HIDDEN, w: 2.4, color: '#ff7b3d', t: 0, life: 0.5 });
    playSfx('mImpact', { pan: pan(x) });
    floatText('¡IMPACTO!', 'sube una fila', '#ff7b3d', 0.85);
    impact(7, app.settings.shake);
    rumble(0.8, 220);
    vibrate([30, 20, 30]);
  });
  on('gameStart', () => { chain = 0; });
}
