import { on } from '../bus.js';
import { app } from '../state.js';
import { playSfx } from '../../audio/index.js';
import { vibrate } from '../../input/haptics.js';
import { showToast } from '../../ui/toast.js';

/**
 * Niveles donde las piezas no giran (constelaciones como Flecha): intentar girar no puede parecer
 * un fallo del táctil. Cada intento suena «denegado» y sacude los botones de girar, y la primera
 * vez de cada partida un aviso explica la regla.
 */
export function ruleReactions() {
  let told = null;
  on('rotateBlocked', ({ game }) => {
    if (game !== app.game || game.hooks.spectate) return; // repeticiones y fantasmas no avisan
    playSfx('denied');
    vibrate([6, 30, 6]);
    document.querySelectorAll('#touch [data-act=cw], #touch [data-act=ccw]').forEach((b) => {
      b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope');
    });
    if (told === game) return;
    told = game;
    showToast({ icon: '↻', kicker: 'Regla de este nivel', name: 'Aquí las piezas no giran', desc: 'Muévelas y suéltalas tal como llegan: el táctil funciona, solo el giro está apagado.', tier: 'bronze', color: '#ffb84f', quiet: true });
  });
}
