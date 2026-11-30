import { test } from 'node:test';
import assert from 'node:assert/strict';
import { testGame } from '../helpers.js';
import { spawn } from '../../src/core/game/spawn.js';
import { tick } from '../../src/core/game/tick.js';
import { hardDrop } from '../../src/core/game/hardDrop.js';
import { tryRotate } from '../../src/core/movement/tryRotate.js';
import { findGroups } from '../../src/arcade/gems/findGroups.js';
import { collapseColumns } from '../../src/arcade/gems/collapseColumns.js';
import { createBoard } from '../../src/core/board/createBoard.js';
import { countType } from '../../src/core/board/countType.js';

const run = (g, secs, step = 1 / 60, every = null) => {
  for (let t = 0, i = 0; t < secs && !g.over; t += step, i++) { tick(g, step); if (every) every(i); }
};

test('Rompemuros empieza con un muro de 8 filas y la bola rompe bloques', () => {
  const { g, names } = testGame('breaker');
  const before = g.board.flat().filter(Boolean).length;
  assert.ok(before >= 70);
  spawn(g);
  run(g, 20);
  assert.ok(g.stats.bricks > 0, 'rompe bloques');
  assert.ok(names().includes('ballLaunch'));
});

test('Rompemuros: la bola nunca se sale del tablero ni se mete en un bloque', () => {
  const { g } = testGame('breaker');
  spawn(g);
  run(g, 60, 1 / 60, (i) => {
    if (i % 50 === 0 && g.cur) hardDrop(g);
    for (const b of g.custom.balls) {
      assert.ok(b.x > 0 && b.x < 10 && b.y > 1.9 && b.y <= 22, `bola en ${b.x},${b.y}`);
    }
  });
});

test('Invasión: girar dispara y derriba drones; una oleada vacía da la siguiente', () => {
  const { g, names } = testGame('invasion');
  spawn(g);
  run(g, 2);
  for (let i = 0; i < 200 && !g.over; i++) { tryRotate(g, 1); run(g, 0.2); }
  assert.ok(g.stats.drones > 0, 'derriba drones');
  assert.ok(names().includes('shot'));
  g.custom.fleet.drones.forEach((d) => { d.alive = false; });
  run(g, 2);
  assert.ok(g.custom.wave >= 2);
});

test('Invasión: si nadie dispara, los drones acaban aterrizando como roca', () => {
  const { g } = testGame('invasion');
  spawn(g);
  run(g, 240, 1 / 30);
  assert.ok((g.stats.landed || 0) > 0 || g.over);
});

test('Gemas: dos piezas iguales que se tocan forman un grupo de 8', () => {
  const b = createBoard();
  for (let x = 0; x < 8; x++) b[21][x] = 'T';
  b[20][0] = 'S';
  assert.equal(findGroups(b).length, 1);
  b[21][7] = 'S';
  assert.equal(findGroups(b).length, 0);
});

test('Gemas: la cascada baja lo de encima de lo que estalló, sin rellenar huecos que ya había', () => {
  const b = createBoard();
  // Columna 3: I en 17, gema que estalla en 18 (ya vacía), hueco viejo en 20 y L en 21
  b[17][3] = 'I'; b[21][3] = 'L';
  const { board, falls } = collapseColumns(b, [[3, 18]]);
  assert.equal(board[18][3], 'I');
  assert.equal(board[20][3], null, 'el hueco de antes sigue');
  assert.equal(board[21][3], 'L');
  assert.equal(falls.length, 1);
  assert.equal(collapseColumns(b, [[5, 21]]).falls.length, 0, 'otra columna no se toca');
});

test('Gemas: al fijar dos piezas iguales juntas estallan y la partida sigue', () => {
  const { g, names } = testGame('gems');
  for (let x = 0; x < 4; x++) g.board[21][x] = 'I';
  g.queue[0] = 'I';
  spawn(g);
  // la I sale en horizontal en las columnas 3..6: se suelta encima de la otra I
  hardDrop(g);
  assert.ok(g.custom.cascade, 'empieza la cascada');
  run(g, 1.5);
  assert.ok(names().includes('gemPop'));
  assert.equal(countType(g.board, 'I'), 0);
  assert.ok(g.cur, 'sale la pieza siguiente');
});
