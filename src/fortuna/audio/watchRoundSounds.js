import { on } from '../../app/bus.js';
import { playSfx } from '../../audio/index.js';

/** Remates de Fortuna: aviso del guardián al empezar su ronda y fanfarria o caída al terminar. */
export function watchRoundSounds() {
  on('gameStart', ({ game }) => { if (game.hooks.fortuna && game.hooks.guardian) setTimeout(() => playSfx('fBoss'), 400); });
  on('finish', ({ game, win }) => { if (game.hooks.fortuna) playSfx(win ? 'fWin' : 'fLose'); });
}
