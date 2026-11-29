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

/** Gemas a juego: brillo antes de estallar, explosión del color del grupo y cadenas que crecen. */
export function gemsReactions() {
  on('gemGlow', ({ chain }) => playSfx('aGlow', { chain }));
  on('gemPop', ({ groups, chain, points }) => {
    const calm = app.settings.calm;
    for (const { cells, type } of groups) {
      const color = (COLORS[type] || COLORS.T)[0];
      for (const [x, y] of cells) spawnParticles(x + 0.5, y - HIDDEN + 0.5, color, calm ? 1 : 4, { speed: 6, life: 0.6, size: 3 });
    }
    playSfx('aPop', { chain });
    impact(3 + chain * 2, app.settings.shake);
    fx.levelFlash = Math.max(fx.levelFlash, Math.min(0.6, 0.2 * chain));
    rumble(Math.min(1, 0.3 + chain * 0.2), 120);
    vibrate(chain > 1 ? [20, 20, 20] : 20);
    floatText(chain > 1 ? `CADENA ×${chain}` : '¡A JUEGO!', `+${points.toLocaleString('es-ES')}`, '#ffd34f', chain > 1 ? 1.1 : 0.85);
  });
  on('gemLand', () => playSfx('aLand'));
}
