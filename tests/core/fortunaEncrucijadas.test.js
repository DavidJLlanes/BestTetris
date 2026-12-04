import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newRun } from '../../src/fortuna/run/newRun.js';
import { finishRound } from '../../src/fortuna/run/finishRound.js';
import { roundTarget } from '../../src/fortuna/run/roundTarget.js';
import { rollEvent } from '../../src/fortuna/encrucijadas/rollEvent.js';
import { chooseEvent } from '../../src/fortuna/encrucijadas/chooseEvent.js';
import { ENCRUCIJADAS } from '../../src/fortuna/config/encrucijadas.js';

const win = { won: true, left: 0, coins: 0, breaks: [], plays: 1, lines: 1, bestPlay: 10, bestName: 'Simple' };

test('tras vencer al guardián sale una encrucijada (y no tras las otras rondas)', () => {
  const run = newRun({ seed: 7 });
  finishRound(run, win);
  assert.equal(run.event, undefined);
  run.ronda = 2;
  finishRound(run, win);
  assert.ok(run.event && ENCRUCIJADAS.some((e) => e.id === run.event.id));
});

test('no se repiten encrucijadas hasta haberlas visto todas', () => {
  const run = newRun({ seed: 3 });
  const ids = ENCRUCIJADAS.map(() => { rollEvent(run); return run.event.id; });
  assert.equal(new Set(ids).size, ENCRUCIJADAS.length);
});

test('cada camino se puede tomar en una partida normal con monedas y no rompe nada', () => {
  for (const e of ENCRUCIJADAS) e.opts.forEach((o, i) => {
    const run = newRun({ seed: 11 });
    run.coins = 30; run.talismans = [{ id: 'rubi', v: 0 }]; run.runas = ['x']; run.event = { id: e.id };
    const r = chooseEvent(run, i);
    assert.ok(r.ok && typeof r.msg === 'string' && r.msg.length, `${e.id} ${i}`);
    assert.ok(run.coins >= 0 && run.deck.length >= 10 && run.event === null);
  });
});

test('el pacto pide más en la próxima sala y seguir de largo no cuenta como cruce', () => {
  const run = newRun({ seed: 5 });
  const before = roundTarget(run, 2, 0);
  run.event = { id: 'pacto' };
  chooseEvent(run, 0);
  assert.ok(roundTarget(run, 2, 0) > before && run.slots === 6 && run.crossings === 1);
  run.event = { id: 'fuente' };
  chooseEvent(run, -1);
  assert.equal(run.crossings, 1);
});

test('un camino que no se puede tomar se rechaza', () => {
  const run = newRun({ seed: 1 });
  run.coins = 0; run.event = { id: 'reloj' };
  assert.equal(chooseEvent(run, 0).ok, false);
  assert.ok(run.event);
});
