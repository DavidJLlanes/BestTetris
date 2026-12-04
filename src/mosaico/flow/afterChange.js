import { playSfx } from '../../audio/index.js';
import { vibrate } from '../../input/haptics.js';
import { spawnEnd } from '../fx/spawnEnd.js';
import { setRescue } from './setRescue.js';
import { mz } from './state.js';

/** Tras una pieza o un potenciador: prepara la siguiente jugada o lanza el final de la partida. */
export function afterChange() {
  const g = mz.game;
  if (g.stuck) { playSfx('mStuck'); vibrate([10, 30, 10]); }
  if (!g.over) { setRescue(g, mz.kind); return; }
  mz.aim = null; mz.bar.on = false;
  mz.overAt = performance.now() / 1000 + 0.35;
  spawnEnd(g, mz.layout);
  playSfx(g.won ? 'mWin' : 'mOver');
  vibrate(g.won ? [20, 40, 20] : 40);
}
