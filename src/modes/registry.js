/**
 * Registro de modos. Para añadir un modo: crea un archivo en ./list/ y añádelo aquí.
 * Nada más del juego necesita cambiar: el menú, los récords y los logros lo recogen solos.
 */
import tutorial from './list/tutorial.js';
import marathon from './list/marathon.js';
import sprint from './list/sprint.js';
import ultra from './list/ultra.js';
import dig from './list/dig.js';
import tide from './list/tide.js';
import master from './list/master.js';
import shadow from './list/shadow.js';
import purist from './list/purist.js';
import daily from './list/daily.js';
import zen from './list/zen.js';
import seasons from './list/seasons.js';
import sway from './list/sway.js';
import chaos from './list/chaos.js';
import powers from './list/powers.js';
import journey from './list/journey.js';
import drift from './list/drift.js';
import breaker from './list/breaker.js';
import invasion from './list/invasion.js';
import gems from './list/gems.js';
import snake from './list/snake.js';
import maze from './list/maze.js';
import climb from './list/climb.js';
import meteor from './list/meteor.js';
import pinball from './list/pinball.js';
import frog from './list/frog.js';
import fortuna from './list/fortuna.js';
import mosaico from './list/mosaico.js';

export const MODES = [tutorial, marathon, sprint, ultra, dig, tide, master, shadow, purist, daily, zen, seasons, sway, chaos, powers, journey, drift, breaker, invasion, gems, snake, maze, climb, meteor, pinball, frog, fortuna, mosaico]
  .sort((a, b) => a.order - b.order);

export const getMode = (id) => MODES.find((m) => m.id === id);
