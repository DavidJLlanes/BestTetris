import { on } from '../app/bus.js';
import { addDay } from '../storage/days.js';
import { addHistory } from '../storage/history.js';
import { gameXp, TIER_XP } from './xp.js';
import { grantXp } from './grantXp.js';
import { trackMosaico } from './trackMosaico.js';

/** Experiencia, días jugados e historial. Va después del perfil y de los logros. */
export function trackProgress() {
  on('finish', ({ game: g }) => {
    if (g.hooks.spectate) return;
    const xp = gameXp(g);
    g.stats.xp = xp;
    addDay(g.lines, xp);
    if (!g.hooks.puzzle) addHistory(g);
    grantXp(xp, 'game');
  });
  on('achievement', (a) => grantXp(TIER_XP[a.tier] || 0, 'achievement'));
  trackMosaico();
}
