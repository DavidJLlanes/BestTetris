import { on } from '../../app/bus.js';
import { onOpen } from '../../ui/overlays.js';
import { inSandbox } from '../run/fortunaStore.js';
import { showCoach, hideCoach, bindCoach } from './coach.js';
import { endTutorial } from './endTutorial.js';
import { TOUR } from './tourSteps.js';

/** Enseña los bocadillos de una pantalla uno tras otro. */
function play(id, i = 0) {
  const steps = TOUR[id], s = steps[i];
  if (!s || !inSandbox()) { hideCoach(); return; }
  showCoach({
    text: s.text, step: `Tutorial · ${i + 1}/${steps.length}`, spotId: s.spot,
    onNext: s.wait ? null : () => play(id, i + 1),
  });
}

/**
 * Tutorial fuera de la partida: al abrir la sala, el resultado o la tienda de la partida de
 * práctica salen sus bocadillos. Volver al inicio de Fortuna lo da por terminado.
 */
export function watchTour() {
  bindCoach(() => endTutorial());
  for (const id of Object.keys(TOUR)) onOpen(id, () => { if (inSandbox()) setTimeout(() => play(id), 350); });
  onOpen('ov-fortuna', () => endTutorial({ back: false }));
  on('gameStart', hideCoach);
  on('menu', hideCoach);
}
