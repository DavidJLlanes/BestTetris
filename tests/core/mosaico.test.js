import { test } from 'node:test';
import assert from 'node:assert/strict';
import { variants } from '../../src/mosaico/core/shapes/variants.js';
import { makePiece } from '../../src/mosaico/core/shapes/makePiece.js';
import { createGame } from '../../src/mosaico/core/game/createGame.js';
import { playPiece } from '../../src/mosaico/core/game/playPiece.js';
import { fullLines } from '../../src/mosaico/core/board/fullLines.js';
import { linePoints } from '../../src/mosaico/core/score/linePoints.js';
import { SHAPES } from '../../src/mosaico/config/shapes.js';

test('orientaciones distintas de cada forma', () => {
  assert.equal(variants(SHAPES.cuadro.rows).length, 1);
  assert.equal(variants(SHAPES.barra.rows).length, 2);
  assert.equal(variants(SHAPES.te.rows).length, 4);
  const p = makePiece('barra', 1);
  assert.deepEqual([p.w, p.h], [1, 4]);
});

test('limpia fila y columna a la vez y puntúa con combo', () => {
  const g = createGame({ seed: 1, size: 8 });
  for (let x = 0; x < 7; x++) g.grid[x] = 'I';      // fila 0 casi llena
  for (let y = 1; y < 8; y++) g.grid[y * 8 + 7] = 'J'; // columna 7 casi llena
  g.tray[0] = makePiece('uno');
  const r = playPiece(g, 0, 7, 0);
  assert.equal(r.n, 2);
  assert.equal(r.combo, 1);
  assert.equal(r.perfect, true);
  assert.equal(g.score, 1 + linePoints(2) + 2000);
  assert.deepEqual(fullLines(g.grid, 8), { rows: [], cols: [] });
});

test('no deja colocar fuera ni encima', () => {
  const g = createGame({ seed: 2 });
  g.tray[0] = makePiece('barra');
  assert.equal(playPiece(g, 0, 6, 0), null);
  g.grid[3] = 'I';
  assert.equal(playPiece(g, 0, 0, 0), null);
});

test('la bandeja se rellena al gastar las tres piezas y la partida acaba si nada cabe', () => {
  const g = createGame({ seed: 3 });
  g.tray = [makePiece('uno'), null, null];
  playPiece(g, 0, 0, 0);
  assert.equal(g.tray.filter(Boolean).length, 3);
  const h = createGame({ seed: 4 });
  h.grid = h.grid.map((_, i) => (i % 2 === (Math.floor(i / 8) % 2) ? 'I' : 0));
  h.tray = [makePiece('dos'), makePiece('uno'), null];
  playPiece(h, 1, 1, 0);
  assert.equal(h.over, true);
});
