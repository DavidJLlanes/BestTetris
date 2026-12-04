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

import { buildLevel } from '../../src/mosaico/levels/buildLevel.js';
import { LEVEL_COUNT } from '../../src/mosaico/config/barrios.js';
import { starsFor } from '../../src/mosaico/core/level/starsFor.js';
import { computeLayout } from '../../src/mosaico/render/computeLayout.js';

test('los 300 niveles se construyen, son siempre iguales y no traen líneas llenas', () => {
  assert.equal(LEVEL_COUNT, 300);
  for (let n = 1; n <= LEVEL_COUNT; n++) {
    const L = buildLevel(n);
    assert.ok(L.pieces > 0 && L.goals.length > 0, `nivel ${n}`);
    const g = createGame(L);
    assert.deepEqual(fullLines(g.grid, g.size), { rows: [], cols: [] }, `nivel ${n}`);
  }
  assert.equal(JSON.stringify(buildLevel(77)), JSON.stringify(buildLevel(77)));
});

test('un nivel se gana al cumplir el objetivo y las estrellas dependen de las piezas que sobran', () => {
  const g = createGame({ seed: 5, pieces: 10, goals: [{ kind: 'lines', need: 1 }] });
  for (let x = 0; x < 7; x++) g.grid[x] = 'I';
  g.tray[0] = makePiece('uno');
  playPiece(g, 0, 7, 0);
  assert.equal(g.won, true); assert.equal(g.end, 'win');
  assert.equal(starsFor(g), 3);
  const h = createGame({ seed: 6, pieces: 1, goals: [{ kind: 'lines', need: 5 }] });
  h.tray[0] = makePiece('uno');
  playPiece(h, 0, 0, 0);
  assert.equal(h.over, true); assert.equal(h.end, 'pieces'); assert.equal(starsFor(h), 0);
});

test('la pantalla de juego cabe entera en los cuatro tamaños de referencia', () => {
  for (const [w, h] of [[440, 689], [800, 1102], [1280, 710], [1920, 952]]) for (const size of [8, 9, 10]) {
    const L = computeLayout(w, h, size), fr = L.cell * 0.35;
    assert.ok(L.board.x - fr >= 0 && L.board.x + L.board.s + fr <= w, `${w}x${h} ancho`);
    assert.ok(L.hud.x >= 0 && L.hud.x + L.hud.w <= w, `${w}x${h} marcador`);
    L.slots.forEach((r) => assert.ok(r.x >= 0 && r.x + r.w <= w + 0.5 && r.y + r.h <= h + 0.5, `${w}x${h} bandeja`));
  }
});

test('obstáculos: hielo doble, piedra, gema, candado, bomba y misión de color', () => {
  const g = createGame({ seed: 9, size: 8, tiles: { 0: { k: 'ice', n: 2 }, 1: { k: 'stone' }, 2: { k: 'gem' } }, preset: { 0: 'I', 2: 'O' }, goals: [{ kind: 'color', color: 'O', need: 1 }] });
  assert.equal(g.grid[1], 'D');
  for (let x = 3; x < 7; x++) g.grid[x] = 'J';
  g.tray[0] = makePiece('uno');
  const r = playPiece(g, 0, 7, 0);
  assert.equal(r.n, 1);
  assert.equal(g.grid[0], 'I'); assert.equal(g.tiles[0].n, 1); // el hielo pierde una capa
  assert.equal(g.grid[1], 'D');                                // la piedra se queda
  assert.equal(g.gems, 1);
  assert.equal(g.colorLines.O, 1); assert.equal(g.won, true);   // «uno» es amarilla

  const h = createGame({ seed: 10, size: 8, preset: { 3: 'T' }, tiles: { 3: { k: 'lock' } } });
  for (let x = 0; x < 7; x++) if (x !== 3) h.grid[x] = 'J';
  for (let x = 0; x < 7; x++) h.grid[8 + x] = 'S';
  h.tray[0] = makePiece('dos', 1); // vertical: llena (7,0) y (7,1)
  const s = playPiece(h, 0, 7, 0);
  assert.deepEqual(s.lines.rows, [1]);                          // la fila 0 tiene candado: no se limpia
  assert.equal(h.tiles[3], null); assert.equal(h.locksBroken, 1); // limpiar la fila de al lado lo abre

  const b = createGame({ seed: 11, size: 8, preset: { 63: 'Z' }, tiles: { 63: { k: 'bomb', n: 1 } } });
  b.tray[0] = makePiece('uno');
  playPiece(b, 0, 0, 0);
  assert.equal(b.over, true); assert.equal(b.end, 'bomb');
});
