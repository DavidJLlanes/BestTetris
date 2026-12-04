import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newRun } from '../../src/fortuna/run/newRun.js';
import { makeRoundMode } from '../../src/fortuna/round/makeRoundMode.js';
import { createGame, spawn, hardDrop, holdPiece } from '../../src/core/game/index.js';

const round = (run) => { const g = createGame(makeRoundMode(run), { rng: () => 0.5 }); spawn(g); return g; };
const drop = (g) => { hardDrop(g); while (g.clearing) { g.clearing.t = 1; g.custom.holdT = 0; } g.board.forEach((r) => r.fill(null)); };

test('la pieza reservada se juega al final de la ronda en vez de perderse', () => {
  const g = round(newRun({ seed: 4 }));
  holdPiece(g); // la primera va a la reserva
  let n = 0;
  while (!g.over && n++ < 200) drop(g);
  assert.ok(g.over);
  assert.equal(g.stats.pieces, g.custom.limit, 'se colocan todas las piezas de la ronda, también la reservada');
  assert.equal(g.hold, null);
});

test('reservar la última pieza no termina la ronda: vuelve a salir y se juega', () => {
  const g = round(newRun({ seed: 9 }));
  while (!g.over && g.stats.pieces < g.custom.limit - 1) drop(g);
  assert.ok(!g.over && g.cur, 'queda la última pieza');
  const last = g.cur.type;
  holdPiece(g);
  assert.ok(!g.over, 'reservar la última no acaba la ronda');
  assert.equal(g.cur.type, last);
  drop(g);
  assert.ok(g.over);
  assert.equal(g.stats.pieces, g.custom.limit);
});

test('abandonar una partida en marcha la apunta como derrota en Récords (y en la del día)', async () => {
  const { abandonRun } = await import('../../src/fortuna/flow/abandonRun.js');
  const { setRun, getMeta } = await import('../../src/fortuna/run/fortunaStore.js');
  const run = newRun({ seed: 5 }); run.started = 12345; run.daily = '2026-12-04';
  setRun(run);
  abandonRun(run);
  const meta = getMeta();
  assert.equal(run.phase, 'over');
  assert.ok(meta.history.some((e) => e.at === 12345 && !e.won));
  assert.equal(meta.dailyBest['2026-12-04'].won, false);
  const n = meta.history.length;
  abandonRun(run); // ya acabada: no se apunta dos veces
  assert.equal(meta.history.length, n);
});
