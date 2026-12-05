import { load } from '../../storage/store.js';
import { streak } from '../../progress/streak.js';
import { loadDays } from '../../storage/days.js';
import { getJourney } from '../../journey/progress/journeyStore.js';
import { frontier } from '../../journey/progress/unlocks.js';

const TIPS = [
  '¿Sabías que cada jugada suena afinada con la música?',
  'Un golpe rápido hacia abajo suelta la pieza de golpe.',
  'Con LB y RB del mando cambias de familia de modos.',
  'Los Raros cambian las reglas. ¡Prueba Marea!',
  'Cuatro líneas a la vez rompen el prisma.',
  'Desliza a los lados sobre los modos para cambiar de familia.',
];

/** Lo que dice Pris según cómo vas: primero lo útil (tutorial, racha, Viaje) y si no, un consejo. */
export function mascotLine(i = 0) {
  if (!load('tutorialDone', false) && !load('tutorialBannerDismissed', false)) return '¡Hola! Soy Pris. Empieza por el tutorial: es un minuto.';
  const s = streak(loadDays());
  if (i % 3 === 0 && s.current >= 2 && !s.playedToday) return `¡Llevas ${s.current} días seguidos! Juega hoy para no perder la racha.`;
  if (i % 3 === 0 && s.current >= 2) return `¡${s.current} días seguidos! Estás que brillas.`;
  if (i % 3 === 1) return `Te espera ${frontier(getJourney()).sky.name}. ¿Despegamos?`;
  return TIPS[Math.floor(i / 3) % TIPS.length];
}
