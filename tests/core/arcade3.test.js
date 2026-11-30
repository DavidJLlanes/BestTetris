import { test } from 'node:test';
import assert from 'node:assert/strict';
import { testGame } from '../helpers.js';
import { spawn } from '../../src/core/game/spawn.js';
import { tick } from '../../src/core/game/tick.js';
import { lockPiece } from '../../src/core/game/lockPiece.js';
import { createPiece } from '../../src/core/pieces/createPiece.js';
import { unlockState } from '../../src/arcade/unlock/unlockState.js';
import { flipperTip } from '../../src/arcade/pinball/flipperTip.js';
import { hopTargets } from '../../src/arcade/frog/hopTargets.js';
import ARCADE from '../../src/achievements/catalog/arcade.js';

const run = (g, secs, step = 1 / 60) => { for (let t = 0; t < secs && !g.over; t += step) tick(g, step); };
const clearBoard = (g) => g.board.forEach((r) => r.fill(null));

test('Lluvia de meteoritos: el cañón sigue a la pieza y derriba lo que tiene encima', () => {
  const { g, names } = testGame('meteor');
  spawn(g);
  g.cur.x = 0; // pieza a la izquierda: el cañón va hacia allí
  g.custom.meteors.push({ id: 99, x: 1.5, y: 8, vx: 0, vy: 1, age: 0, spin: 0, shape: 1, trail: [] });
  run(g, 1);
  assert.ok(g.custom.cannon.x < 3, 'el cañón se ha movido hacia la pieza');
  assert.ok(names().includes('meteorShot'));
  assert.equal(g.stats.meteors, 1);
});

test('Lluvia de meteoritos: el que llega abajo rompe la pila, queda de roca y sube una fila', () => {
  const { g, names } = testGame('meteor');
  clearBoard(g);
  for (let x = 0; x < 10; x++) if (x !== 4) g.board[21][x] = 'J';
  g.custom.cannon.cool = 99; // sin disparar
  g.custom.meteors.push({ id: 99, x: 7.5, y: 20.2, vx: 0, vy: 1, age: 0, spin: 0, shape: 1, trail: [] });
  run(g, 0.5);
  assert.ok(names().includes('meteorImpact'));
  assert.equal(g.stats.impacts, 1);
  assert.ok(names().includes('garbage'));
  assert.equal(g.board[20][7], 'G', 'la roca queda donde rompió');
});

test('Lluvia de meteoritos: cada línea es una ráfaga que derriba un meteorito', () => {
  const { g, names } = testGame('meteor');
  g.custom.meteors.push({ id: 98, x: 8.5, y: 6, vx: 0, vy: 1, age: 0, spin: 0, shape: 1, trail: [] });
  g.lines += 1;
  run(g, 0.05);
  assert.ok(names().includes('meteorSalvo'));
  assert.equal(g.custom.meteors.length, 0);
});

test('Pinball: los bloques puntúan con el multiplicador y las líneas lo suben', () => {
  const { g, names } = testGame('pinball');
  g.custom.relaunch = 0;
  run(g, 4);
  assert.ok(g.stats.hits > 0, 'la bola golpea la mesa');
  const before = g.score;
  g.lines += 3; // ×1→×2 cuesta 1 línea y ×2→×3 cuesta 2
  run(g, 0.02);
  assert.equal(g.custom.mult, 3);
  g.lines += 2;
  run(g, 0.02);
  assert.equal(g.custom.mult, 3, 'para ×4 hacen falta 3 líneas más');
  assert.ok(names().includes('pinMult'));
  assert.ok(g.score >= before);
});

test('Pinball: los flippers apuntan al centro y la bola que llega al fondo se pierde', () => {
  const { g, names } = testGame('pinball');
  const [l, r] = g.custom.flippers;
  assert.ok(flipperTip(l).x > l.hx && flipperTip(r).x < r.hx);
  clearBoard(g);
  g.custom.ball = { x: 5, y: 20.5, vx: 0, vy: 5, trail: [], age: 1 };
  run(g, 0.5);
  assert.ok(names().includes('pinDrain'));
  assert.equal(g.stats.drains, 1);
});

test('Pinball: un flipper que golpea lanza la bola hacia arriba', () => {
  const { g, names } = testGame('pinball');
  const f = g.custom.flippers[0];
  const tip = flipperTip(f);
  g.custom.ball = { x: (f.hx + tip.x) / 2, y: (f.hy + tip.y) / 2 - 0.6, vx: 0, vy: 3, trail: [], age: 1 };
  run(g, 0.15);
  assert.ok(names().includes('flipHit'));
  assert.ok(!g.custom.ball || g.custom.ball.vy < 0);
});

test('Ranita: salta a las piezas flotantes y llega a la orilla', () => {
  const { g, names } = testGame('frog');
  clearBoard(g);
  g.custom.leaves = [];
  g.custom.spawn = 99;
  const f = g.custom.frog;
  Object.assign(f, { x: 4.5, y: 21, on: { kind: 'ground' }, hop: null, wait: 0 });
  for (const y of [18, 14.5, 11, 7.5, 4]) g.custom.leaves.push({ id: 100 + y, x: 3, y, w: 3, vx: 0, vy: 0, age: 1 });
  g.custom.leaves.forEach((l) => { l.vy = 0; });
  g.level = 1;
  spawn(g);
  g.cur = null;
  run(g, 6);
  assert.ok(names().includes('frogHop'));
  assert.ok(names().includes('frogCross'));
  assert.equal(g.stats.crossings, 1);
});

test('Ranita: no salta más de cuatro filas y las piezas que tocan la pila se petrifican', () => {
  const { g, names } = testGame('frog');
  clearBoard(g);
  const f = g.custom.frog;
  Object.assign(f, { x: 4.5, y: 21, on: { kind: 'ground' }, hop: null, wait: 1 });
  g.custom.leaves = [{ id: 1, x: 3, y: 15, w: 3, vx: 0, vy: 0, age: 1 }];
  assert.ok(!hopTargets(g, f).some((t) => t.kind === 'leaf'));
  g.custom.leaves[0].y = 18;
  assert.ok(hopTargets(g, f).some((t) => t.kind === 'leaf'));
  g.custom.leaves = [{ id: 2, x: 6, y: 20.9, w: 2, vx: 0, vy: 1, age: 1 }];
  g.custom.spawn = 99;
  spawn(g);
  run(g, 0.3);
  assert.ok(names().includes('leafStone'));
  assert.equal(g.board[21][6], 'G');
});

test('Ranita: si tu pieza se fija con la rana encima, la rana queda sobre la pila', () => {
  const { g } = testGame('frog');
  clearBoard(g);
  g.cur = Object.assign(createPiece('O'), { x: 4, y: 19 });
  Object.assign(g.custom.frog, { x: 5.5, y: 19, on: { kind: 'piece', dx: 1.5 }, hop: null, wait: 5 });
  lockPiece(g);
  assert.equal(g.custom.frog.on.kind, 'ground');
});

test('Arcade: Meteoritos, Pinball y Ranita se abren en cadena tras Plataformas y cuentan para todos los oros', () => {
  assert.equal(unlockState('meteor').after, 'climb');
  assert.equal(unlockState('pinball').after, 'meteor');
  assert.equal(unlockState('frog').after, 'pinball');
  const ids = ARCADE.map((a) => a.id);
  for (const id of ['meteor-150', 'pinball-80k', 'frog-cross6']) assert.ok(ids.includes(id));
  assert.equal(ARCADE.filter((a) => a.tier === 'gold').length, 9);
});

test('Laberinto: una salida encerrada por huecos tapados se abre en otro sitio', async () => {
  const { exitSealed } = await import('../../src/arcade/maze/exitSealed.js');
  const { g } = testGame('maze');
  for (const row of g.board) row.fill(null);
  // Explorador abajo a la izquierda; la salida, en un hueco tapado al otro lado de una columna vacía cubierta
  for (let x = 0; x < 10; x++) g.board[21][x] = x === 5 ? null : 'G';
  for (let x = 0; x < 10; x++) g.board[20][x] = 'G';
  Object.assign(g.custom.explorer, { x: 0, y: 21, rx: 0, ry: 21 });
  g.board[21][4] = null; g.board[21][6] = null;
  g.custom.exit = { x: 5, y: 21, age: 0 };
  // La fila 20 tapa los huecos de la 21 pero el explorador puede subir por ella: no está encerrada
  assert.equal(exitSealed(g), false);
  // Si además la fila 20 tiene un hueco bajo techo, la salida al fondo queda sin camino posible
  for (let x = 0; x < 10; x++) g.board[19][x] = 'G';
  for (let x = 0; x < 10; x++) g.board[20][x] = null;
  g.board[20][0] = 'G';
  assert.equal(exitSealed(g), true);
  g.custom.rest = 0; g.custom.ghostTimer = 99;
  run(g, 5);
  assert.notDeepEqual([g.custom.exit.x, g.custom.exit.y], [5, 21], 'la salida se ha movido');
  assert.equal(exitSealed(g), false);
});

test('Arcade: una cuenta con la ventaja todosLosModos lo tiene todo abierto; sin sesión, no', async () => {
  const mem = new Map(), had = globalThis.localStorage;
  globalThis.localStorage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
  const { saveMeta } = await import('../../src/sync/syncMeta.js');
  const { unlockState } = await import('../../src/arcade/unlock/unlockState.js');
  saveMeta({ user: 'DavidJLlanes', perks: { todosLosModos: true } });
  assert.equal(unlockState('frog').open, true);
  assert.equal(unlockState('frog').perk, true);
  saveMeta({ user: null, perks: { todosLosModos: true } }); // sesión cerrada: la ventaja ya no vale
  assert.equal(unlockState('frog').perk, undefined);
  saveMeta({ user: 'otro', perks: {} });
  assert.equal(unlockState('frog').perk, undefined);
  globalThis.localStorage = had;
});
