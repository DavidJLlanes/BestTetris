import { on } from '../app/bus.js';
import { getProfile, saveProfile } from '../storage/profile.js';
import { addDay } from '../storage/days.js';
import { mosaicoXp } from './mosaicoXp.js';
import { grantXp } from './grantXp.js';

/**
 * Mosaico en el progreso de BestTris: cada partida terminada cuenta como partida jugada (y ganada),
 * suma su tiempo, marca el día (racha y calendario) y da experiencia. Sus líneas no se suman a las
 * de los demás modos (son filas y columnas de otro tablero).
 */
export function trackMosaico() {
  on('mosaico', ({ mz: g, won }) => {
    if (!g) return; // encender un local también avisa, pero no es una partida
    const p = getProfile();
    p.games++;
    p.playTime += Math.round(g.time || 0);
    p.modesPlayed.mosaico = (p.modesPlayed.mosaico || 0) + 1;
    if (won) p.modesWon.mosaico = (p.modesWon.mosaico || 0) + 1;
    saveProfile();
    const xp = mosaicoXp(g);
    addDay(0, xp);
    grantXp(xp, 'game');
  });
}
