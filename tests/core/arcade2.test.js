import { test } from 'node:test';
import assert from 'node:assert/strict';
import { testGame } from '../helpers.js';
import { spawn } from '../../src/core/game/spawn.js';
import { tick } from '../../src/core/game/tick.js';
import { lockPiece } from '../../src/core/game/lockPiece.js';
import { createPiece } from '../../src/core/pieces/createPiece.js';
import { findPath } from '../../src/arcade/shared/findPath.js';
import { afterClear } from '../../src/arcade/shared/afterClear.js';
import { heroMoves } from '../../src/arcade/climb/heroMoves.js';
import { unlockState } from '../../src/arcade/unlock/unlockState.js';

const run = (g, secs, step = 1 / 60) => { for (let t = 0; t < secs && !g.over; t += step) tick(g, step); };
const clearBoard = (g) => g.board.forEach((r) => r.fill(null));

test('findPath: camino más corto o, si no hay meta, el nodo con mejor puntuación', () => {
  const next = (n) => [{ x: n.x + 1, y: n.y }].filter((m) => m.x <= 5);
  assert.equal(findPath({ x: 0, y: 0 }, next, (n) => n.x === 3).path.length, 3);
  const r = findPath({ x: 0, y: 0 }, next, () => false, (n) => Math.abs(n.x - 9));
  assert.equal(r.reached, false);
  assert.equal(r.path[r.path.length - 1].x, 5);
});

test('afterClear: lo de encima de las filas quitadas baja', () => {
  assert.equal(afterClear(10, [20, 21]), 12);
  assert.equal(afterClear(21, [20]), 21);
});

test('Serpiente estelar: va a por los astros y crece al comerlos', () => {
  const { g, names } = testGame('snake');
  clearBoard(g);
  g.custom.astros = [{ x: 8, y: g.custom.snake.body[0][1], age: 0, spin: 0 }];
  run(g, 5);
  assert.ok(g.stats.astros >= 1, 'come astros');
  assert.ok(g.custom.snake.body.length > 4, 'crece');
  assert.ok(names().includes('astroEat'));
});

test('Serpiente estelar: una pieza fijada sobre el cuerpo lo corta y sobre la cabeza la apaga', () => {
  const { g, names } = testGame('snake');
  clearBoard(g);
  const s = g.custom.snake;
  s.body = [[5, 10], [4, 10], [3, 10], [2, 10], [1, 10], [0, 10]];
  s.prev = s.body.map((p) => p.slice());
  g.custom.snake.route = [];
  g.cur = Object.assign(createPiece('O'), { x: 0, y: 9 }); // tapa (0,10) y (1,10): la cola
  lockPiece(g);
  assert.ok(names().includes('snakeCut'));
  assert.equal(g.custom.snake.body.length, 4);
  g.cur = Object.assign(createPiece('O'), { x: 4, y: 9 }); // ahora la cabeza
  lockPiece(g);
  assert.ok(names().includes('snakeCrash'));
  assert.equal(g.custom.snake, null);
});

test('Laberinto: el explorador llega a la salida cuando hay camino de bloques', () => {
  const { g, names } = testGame('maze');
  clearBoard(g);
  for (let x = 0; x < 10; x++) g.board[21][x] = 'G';
  Object.assign(g.custom.explorer, { x: 0, y: 21, rx: 0, ry: 21 });
  g.custom.exit = { x: 9, y: 20, age: 0 };
  spawn(g);
  run(g, 6);
  assert.ok(names().includes('gateReach'));
  assert.equal(g.stats.gates, 1);
});

test('Laberinto: un fantasma que alcanza al explorador le quita una vida y las líneas los disuelven', () => {
  const { g } = testGame('maze');
  const e = g.custom.explorer;
  g.custom.ghosts.push({ x: e.rx + 0.5, y: e.ry + 0.5, t: 1, seed: 0 });
  g.custom.ghostTimer = 99;
  run(g, 0.1);
  assert.equal(g.custom.lives, 2);
  g.custom.ghosts.push({ x: 5, y: 5, t: 1, seed: 0 });
  g.lines += 1;
  run(g, 0.05);
  assert.equal(g.custom.ghosts.length, 0);
});

test('Plataformas: el héroe sube dos filas de un salto pero no tres', () => {
  const { g } = testGame('climb');
  clearBoard(g);
  g.board[21][3] = 'G'; g.board[20][3] = 'G';
  assert.ok(heroMoves(g, { x: 2, y: 21 }, new Set()).some((m) => m.x === 3 && m.y === 19 && m.kind === 'jump'));
  g.board[19][3] = 'G';
  assert.ok(!heroMoves(g, { x: 2, y: 21 }, new Set()).some((m) => m.x === 3));
});

test('Plataformas: sube por una escalera hasta la estrella', () => {
  const { g, names } = testGame('climb');
  clearBoard(g);
  for (let i = 0; i < 4; i++) for (let y = 21 - i; y <= 21; y++) g.board[y][3 + i] = 'G';
  Object.assign(g.custom.hero, { x: 1, y: 21, fx: 1, fy: 21, t: 1, dur: 1 });
  g.custom.star = { x: 7, y: 16, t: 40, life: 40, age: 0 };
  spawn(g);
  g.cur = null; // sin pieza que estorbe
  run(g, 8);
  assert.ok(names().includes('starReach'));
});

test('Plataformas: si se acaba el tiempo de la estrella sube una fila y sale otra', () => {
  const { g, names } = testGame('climb');
  g.custom.star.t = 0.01;
  spawn(g);
  run(g, 0.1);
  assert.ok(names().includes('starFade'));
  assert.ok(g.board[21].some(Boolean));
});

test('Arcade: Serpiente, Laberinto y Plataformas se abren en cadena tras Gemas', () => {
  assert.equal(unlockState('snake').after, 'gems');
  assert.equal(unlockState('maze').after, 'snake');
  assert.equal(unlockState('climb').after, 'maze');
});
