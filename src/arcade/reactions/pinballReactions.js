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

let streak = 0; // golpes seguidos: la campanita va subiendo

/** Pinball: chispas en cada parachoques, golpes de flipper, el multiplicador que sube y la bola perdida. */
export function pinballReactions() {
  on('pinHit', ({ x, y, mult, count }) => {
    const calm = app.settings.calm;
    spawnParticles(x + 0.5, y - HIDDEN + 0.2, '#ffd34f', calm ? 1 : 4, { speed: 4, vy: -3, life: 0.4, size: 2 });
    playSfx('pBump', { mult, pan: pan(x + 0.5), i: streak++ });
    if (count % 50 === 0) floatText(`${count} GOLPES`, '', '#ffd34f', 0.7);
  });
  on('flip', ({ side }) => playSfx('pFlip', { pan: side * 0.8 }));
  on('flipHit', ({ x, y, side }) => {
    playSfx('pKick', { pan: side * 0.8 });
    fx.rings.push({ x, y: y - HIDDEN, w: 1, color: '#ff3fd2', t: 0, life: 0.3 });
    rumble(0.3, 60);
  });
  on('pinMult', ({ mult }) => {
    playSfx('pMult', { mult });
    fx.levelFlash = Math.max(fx.levelFlash, 0.25);
    floatText(`MULTIPLICADOR ×${mult}`, '', '#ffd34f', 0.9, 1.4);
    vibrate(15);
  });
  on('pinMultDown', () => playSfx('pDown'));
  on('pinLaunch', ({ x, y }) => { playSfx('pLaunch'); spawnParticles(x, y - HIDDEN, '#ffffff', 8, { speed: 4, life: 0.4, size: 2 }); });
  on('pinDrain', ({ x, y = 19.6, rows = 1 }) => {
    streak = 0;
    playSfx('pDrain');
    spawnParticles(x, y, '#ff3355', 14, { speed: 6, vy: -6, life: 0.6, size: 2.5 });
    floatText('BOLA PERDIDA', rows > 1 ? `suben ${rows} filas` : 'sube una fila', '#ff3355', 0.85);
    impact(6, app.settings.shake);
    rumble(0.7, 200);
    vibrate([25, 30, 25]);
  });
  on('gameStart', () => { streak = 0; });
}
