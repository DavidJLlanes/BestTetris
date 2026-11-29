import { on } from '../../app/bus.js';
import { app } from '../../app/state.js';
import { HIDDEN } from '../../config/board.js';
import { COLORS } from '../../config/colors.js';
import { spawnParticles } from '../../effects/spawnParticles.js';
import { floatText } from '../../effects/floatText.js';
import { impact } from '../../effects/impact.js';
import { fx } from '../../effects/state.js';
import { playSfx } from '../../audio/index.js';
import { rumble } from '../../input/gamepad/rumble.js';
import { vibrate } from '../../input/haptics.js';

const pan = (x) => (x - 5) / 5;
let streak = 0; // bloques seguidos sin tocar la pala: la escala sube

/** Rompemuros: chispas del color del bloque, golpe de pala, bola perdida y multibola. */
export function breakerReactions() {
  on('brick', ({ x, y, type }) => {
    const calm = app.settings.calm;
    spawnParticles(x + 0.5, y - HIDDEN + 0.5, (COLORS[type] || COLORS.X)[0], calm ? 2 : 7, { speed: 6, life: 0.5, size: 2.5 });
    playSfx('aBrick', { i: streak++, pan: pan(x) });
    if (!calm) impact(1.5, app.settings.shake);
  });
  on('paddle', ({ x, y, count }) => {
    streak = 0;
    playSfx('aPaddle', { pan: pan(x) });
    fx.rings.push({ x, y: y - HIDDEN + 0.3, w: 1.2, color: '#46e6ff', t: 0, life: 0.35 });
    rumble(0.25, 60);
    if (count % 10 === 0) floatText(`${count} PARADAS`, '', '#46e6ff', 0.7);
  });
  on('ballWall', ({ x }) => playSfx('aWall', { pan: pan(x) }));
  on('ballLaunch', ({ x, y }) => { playSfx('aLaunch'); spawnParticles(x, y - HIDDEN, '#46e6ff', 10, { speed: 4, life: 0.5, size: 2 }); });
  on('multiBall', () => { floatText('¡MULTIBOLA!', '', '#46e6ff', 1); playSfx('aWave'); });
  on('ballLost', ({ x, last }) => {
    playSfx('aLost');
    spawnParticles(x, 19.6, '#ff3355', 14, { speed: 6, vy: -6, life: 0.6, size: 2.5 });
    if (!last) return;
    floatText('BOLA PERDIDA', 'sube una fila', '#ff3355', 0.8);
    impact(6, app.settings.shake);
    rumble(0.7, 200);
    vibrate([25, 30, 25]);
  });
  on('gameStart', () => { streak = 0; });
}
