import { HIDDEN } from '../../config/board.js';
import { seedTable } from './seedTable.js';
import { newFlipper } from './newFlipper.js';
import { placeFlippers } from './placeFlippers.js';
import { PINBALL } from './config.js';

/** Estado inicial de Pinball: la mesa de parachoques, los dos flippers y la bola a punto de caer. */
export function setupPinball(g) {
  seedTable(g);
  Object.assign(g.custom, {
    ball: null, relaunch: PINBALL.relaunch * 0.6, dropX: 2, flippers: [newFlipper(-1), newFlipper(1)],
    lit: {}, mult: 1, multT: 0, charge: 0, seenLines: 0, owedRows: 0, clock: 0, topY: HIDDEN,
  });
  Object.assign(g.stats, { hits: 0, multMax: 1, drains: 0 });
  placeFlippers(g, 1);
}
