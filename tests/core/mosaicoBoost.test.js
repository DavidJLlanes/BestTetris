import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makePiece } from '../../src/mosaico/core/shapes/makePiece.js';
import { createGame } from '../../src/mosaico/core/game/createGame.js';
import { playPiece } from '../../src/mosaico/core/game/playPiece.js';
import { rotateSlot } from '../../src/mosaico/core/game/rotateSlot.js';
import { applyBoost } from '../../src/mosaico/core/boost/applyBoost.js';
import { starsFor } from '../../src/mosaico/core/level/starsFor.js';
import { levelCoins } from '../../src/mosaico/progress/levelCoins.js';
import { freeCoins } from '../../src/mosaico/progress/freeCoins.js';

test('martillo, cohete y bomba rompen lo que toca', () => {
  const g = createGame({ seed: 3, preset: { 0: 'D', 1: 'T', 2: 'J' }, tiles: { 0: { k: 'stone' }, 1: { k: 'ice', n: 2 }, 2: { k: 'lock' } } });
  assert.equal(applyBoost(g, 'hammer', { x: 4, y: 4 }), null);   // casilla vacía: no se gasta
  applyBoost(g, 'hammer', { x: 0, y: 0 });
  assert.equal(g.grid[0], 0);                                       // la piedra sí cae con el martillo
  applyBoost(g, 'hammer', { x: 1, y: 0 });
  assert.equal(g.tiles[1].n, 1); assert.equal(g.grid[1], 'T');     // hielo doble: pierde una capa
  applyBoost(g, 'hammer', { x: 2, y: 0 });
  assert.equal(g.tiles[2], null); assert.equal(g.grid[2], 'J'); assert.equal(g.locksBroken, 1);
  const r = applyBoost(g, 'rocket', { x: 5, y: 0 });
  assert.equal(g.grid.slice(0, 8).filter(Boolean).length, 0); assert.equal(r.cleared.length, 2);
  for (let i = 0; i < 64; i++) g.grid[i] = 'S';
  assert.equal(applyBoost(g, 'blast', { x: 0, y: 0 }).cleared.length, 4); // esquina: 2×2
});

test('giros limitados y deshacer con penalización', () => {
  const g = createGame({ seed: 4, pieces: 20, spins: 1 });
  g.tray[0] = makePiece('barra');
  assert.equal(rotateSlot(g, 0), true); assert.equal(g.tray[0].h, 4);
  assert.equal(rotateSlot(g, 0), false);                            // sin giros
  g.undoable = true;
  const before = g.grid.join();
  playPiece(g, 0, 0, 0);
  assert.equal(g.piecesLeft, 19);
  applyBoost(g, 'undo');
  assert.equal(g.grid.join(), before); assert.equal(g.tray[0].shape, 'barra');
  assert.equal(g.piecesLeft, 19);                                   // vuelve la pieza, pero gasta una del nivel
  assert.equal(applyBoost(g, 'undo'), null);                        // solo una vez
});

test('sin sitio: espera si hay rescate y +5 piezas no da estrellas', () => {
  const g = createGame({ seed: 5, pieces: 3, goals: [{ kind: 'lines', need: 99 }] });
  for (let i = 0; i < 64; i++) g.grid[i] = (i % 8 === 7 || i >= 56) ? 0 : 'S';
  g.grid[63] = 'S'; g.grid[62] = 'S';
  g.tray = [makePiece('bloque'), null, null]; g.rescue = true; g.spins = 0;
  g.tray[1] = makePiece('uno');
  playPiece(g, 1, 7, 0);
  assert.equal(g.over, false); assert.equal(g.stuck, 'moves');
  g.rescue = false; g.rescueMore = true;
  applyBoost(g, 'hammer', { x: 0, y: 7 });
  assert.equal(applyBoost(g, 'more').id, 'more');
  assert.equal(g.piecesLeft, 7); g.won = true;
  assert.equal(starsFor(g), 3);                                     // 2 de 3 sobran sin contar las compradas
  g.piecesLeft = 5;
  assert.equal(starsFor(g), 1);
});

test('monedas: más la primera vez, solo estrellas nuevas al repetir', () => {
  assert.equal(levelCoins({ boss: false }, 2, 0), 40);
  assert.equal(levelCoins({ boss: true }, 3, 0), 90);
  assert.equal(levelCoins({ boss: false }, 3, 2), 13);
  assert.equal(levelCoins({ boss: false }, 1, 3), 3);
  assert.equal(freeCoins(100000), 50);
});

test('los 300 niveles están calibrados', async () => {
  const { LEVEL_TUNING } = await import('../../src/mosaico/config/levelTuning.js');
  const { buildLevel } = await import('../../src/mosaico/levels/buildLevel.js');
  assert.equal(LEVEL_TUNING.length, 300);
  for (let n = 1; n <= 300; n++) {
    const L = buildLevel(n), [pieces, ease] = LEVEL_TUNING[n - 1];
    assert.equal(L.pieces, pieces); assert.ok(pieces >= 5 && pieces <= 120, `nivel ${n}: ${pieces} piezas`);
    assert.ok(ease >= 0 && ease <= 5);
    L.goals.forEach((o) => assert.ok(o.need >= 1));
  }
});

test('álbum del mes: 20 cromos distintos y fijos por mes', async () => {
  const { albumCards } = await import('../../src/mosaico/album/albumCards.js');
  const { progressCards } = await import('../../src/mosaico/album/progressCards.js');
  const a = albumCards('2026-12'), b = albumCards('2026-12'), c = albumCards('2027-01');
  assert.equal(a.length, 20); assert.equal(new Set(a.map((x) => x.name)).size, 20);
  assert.deepEqual(a, b); assert.notDeepEqual(a.map((x) => x.name), c.map((x) => x.name));
  assert.equal(progressCards(9, 11, false), 1); assert.equal(progressCards(11, 12, true), 1); assert.equal(progressCards(10, 30, false), 2);
});
