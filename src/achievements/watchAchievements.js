import { on, emit } from '../app/bus.js';
import { getUnlocked, markUnlocked } from '../storage/achievements.js';
import { getProfile } from '../storage/profile.js';
import { checkAchievements } from './checkAchievements.js';

const EVENTS = ['score', 'clear', 'perfectClear', 'levelUp', 'hold', 'finish', 'xp', 'journey', 'journeyBuy', 'journeyShare', 'fortuna', 'fortunaPlay', 'fortunaRuna', 'mosaico', 'mosaicoPlay'];
const WITHOUT_GAME = ['xp', 'journeyBuy', 'journeyShare', 'fortuna', 'mosaico', 'mosaicoPlay']; // sucesos del jugador, no de una partida

/** Escucha la partida y desbloquea logros; avisa con el evento 'achievement'. */
export function watchAchievements() {
  for (const event of EVENTS) {
    on(event, (data) => {
      if (!data.game && !WITHOUT_GAME.includes(event)) return;
      if (data.practice) return; // partidas de práctica (tutorial de Fortuna): no dan logros
      const found = checkAchievements(event, { g: data.game || null, data, profile: getProfile() }, getUnlocked());
      for (const a of found) { markUnlocked(a.id); emit('achievement', a); }
    });
  }
}
