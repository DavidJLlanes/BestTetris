import { on } from '../../app/bus.js';
import { playSfx } from '../../audio/index.js';
import { tapeStop } from '../../audio/songs/index.js';

/** Remates de Fortuna: aviso del guardián al empezar su ronda y fanfarria o caída (con la música frenándose) al terminar. */
export function watchRoundSounds() {
  on('gameStart', ({ game }) => { if (game.hooks.fortuna && game.hooks.guardian) setTimeout(() => playSfx('fBoss'), 400); });
  on('finish', ({ game, win }) => {
    if (!game.hooks.fortuna) return;
    playSfx(win ? 'fWin' : 'fLose');
    if (!win) tapeStop(); // al perder, la música se frena como una cinta
  });
}
