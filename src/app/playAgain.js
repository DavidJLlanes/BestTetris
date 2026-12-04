import { app } from './state.js';
import { startGame } from './startGame.js';
import { getMode } from '../modes/registry.js';
import { openJourney } from '../journey/ui/openJourney.js';
import { openFortuna } from '../fortuna/flow/openFortuna.js';
import { forfeitGame } from './forfeit/forfeitGame.js';

/**
 * «Otra vez»: repite el modo actual. Un modo puede decidir cómo (una constelación del Viaje cobra
 * combustible y lleva sus poderes); el Viaje desde el menú abre su mapa.
 */
export function playAgain() {
  if (forfeitGame({ show: true })) return; // Fortuna: reiniciar a medias es perder la ronda
  const m = app.modeDef || getMode(app.modeId);
  if (m && m.relaunch) m.relaunch();
  else if (m && m.opens) m.opens();
  else if (m && m.opensMap) openJourney();
  else if (m && m.opensHub) openFortuna();
  else startGame(m || app.modeId);
}
