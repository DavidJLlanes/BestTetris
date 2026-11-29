import { on } from '../../app/bus.js';
import { load, save } from '../../storage/store.js';
import { getMode } from '../../modes/registry.js';
import { showToast } from '../../ui/toast.js';
import { UNLOCK_RULES } from './unlockRules.js';
import { unlockState } from './unlockState.js';

/** Al acabar una partida Arcade, si se ha abierto un modo nuevo, lo celebra una sola vez. */
export function watchUnlocks() {
  on('finish', ({ game }) => {
    if (!game.hooks.arcade) return;
    setTimeout(() => { // después de guardar el récord
      const seen = load('arcadeSeen', []);
      for (const id of Object.keys(UNLOCK_RULES)) {
        if (seen.includes(id) || !unlockState(id).open) continue;
        seen.push(id);
        const m = getMode(id);
        showToast({ id: 'arcade-unlock', tier: 'gold', color: '#ff3fd2', kicker: 'Nuevo modo Arcade', name: m.name, desc: m.description });
      }
      save('arcadeSeen', seen);
    }, 0);
  });
}
