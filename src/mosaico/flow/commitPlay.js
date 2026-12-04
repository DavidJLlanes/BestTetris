import { playSfx } from '../../audio/index.js';
import { vibrate } from '../../input/haptics.js';
import { playPiece } from '../core/game/playPiece.js';
import { spawnPlace } from '../fx/spawnPlace.js';
import { spawnClear } from '../fx/spawnClear.js';
import { spawnEnd } from '../fx/spawnEnd.js';
import { spawnTiles } from '../fx/spawnTiles.js';
import { mz } from './state.js';

/** Coloca de verdad una pieza: reglas, efectos, sonido y vibración. Devuelve si se pudo. */
export function commitPlay(slot, x, y) {
  const r = playPiece(mz.game, slot, x, y);
  if (!r) return false;
  spawnPlace(r);
  const low = document.documentElement.classList.contains('q-low');
  spawnTiles(r, mz.layout, low);
  if (r.hits.some((h) => h.k === 'lock')) playSfx('mUnlock');
  if (r.cleared.some((c) => c.tile && c.tile.k === 'gem')) playSfx('mGem');
  if (r.hits.some((h) => h.k === 'ice') || r.cleared.some((c) => c.tile && c.tile.k === 'ice')) playSfx('mIce');
  if (r.boom.length) playSfx('mBoom');
  playSfx('mPlace', { cells: r.piece.cells.length });
  if (r.n) {
    spawnClear(r, mz.layout, low);
    playSfx(r.perfect ? 'mPerfect' : 'mClear', { n: r.n, combo: r.combo });
    vibrate(r.n >= 2 ? 30 : 16);
  } else vibrate(8);
  if (mz.game.over) {
    mz.overAt = performance.now() / 1000 + 0.35;
    spawnEnd(mz.game, mz.layout);
    playSfx(mz.game.won ? 'mWin' : 'mOver');
    vibrate(mz.game.won ? [20, 40, 20] : 40);
  }
  return true;
}
