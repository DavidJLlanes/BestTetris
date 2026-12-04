import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newRun } from '../../src/fortuna/run/newRun.js';
import { cleanRun } from '../../src/fortuna/run/clean/cleanRun.js';
import { cleanMeta } from '../../src/fortuna/run/clean/cleanMeta.js';
import { fuseTalismans } from '../../src/fortuna/shop/fuseTalismans.js';
import { sellTalisman } from '../../src/fortuna/shop/sellTalisman.js';
import { recordMeta } from '../../src/fortuna/flow/recordMeta.js';
import { codeLocked } from '../../src/fortuna/daily/codeLocked.js';
import fortuna from '../../src/achievements/catalog/fortuna.js';

const trophy = (id) => fortuna.find((a) => a.id === id);
const check = (id, data) => trophy(id).test({ data: { kind: 'buy', meta: {}, ...data } });

test('una partida importada no cuela talismanes, ediciones ni pegatinas desconocidas', () => {
  const run = newRun({ seed: 3 });
  run.talismans = [{ id: 'rubi', v: 0, ed: 'x" onmouseover="alert(1)', stk: 'nada' }, { id: 'no-existe', v: 0 }];
  run.deck[0].mod = 'falso'; run.deck[1].seal = '"><b>';
  run.runas = ['eco', 'inventada']; run.phase = 'rara'; run.risk = 99;
  run.shop = { items: [{ k: 'talisman', id: 'falso', price: 3 }] };
  const r = cleanRun(JSON.parse(JSON.stringify(run)));
  assert.deepEqual(r.talismans, [{ id: 'rubi', v: 0 }]);
  assert.equal(r.deck[0].mod, null);
  assert.equal(r.deck[1].seal, undefined);
  assert.deepEqual(r.runas, ['eco']);
  assert.equal(r.phase, 'over');
  assert.equal(r.risk, 8);
  assert.equal(r.shop, null);
  assert.equal(cleanRun({ deck: [] }), null);
  assert.equal(cleanRun('nada'), null);
});

test('las marcas importadas se quedan con listas de textos y números', () => {
  const m = cleanMeta({ used: ['rubi', 7, null], history: [{ at: 1, end: 2, sala: '<i>', tal: ['rubi', {}] }], beaten: 'x' });
  assert.deepEqual(m.used, ['rubi']);
  assert.deepEqual(m.beaten, []);
  assert.equal(m.history[0].sala, 0);
  assert.deepEqual(m.history[0].tal, ['rubi']);
});

test('fundir no quita una pegatina efímera ni de alquiler', () => {
  const run = newRun({ seed: 2 });
  run.coins = 20;
  run.talismans = [{ id: 'rubi', v: 0, stk: 'efimero', left: 2 }, { id: 'zafiro', v: 0, stk: 'eterno' }];
  fuseTalismans(run, 'diamante');
  assert.deepEqual(run.talismans, [{ id: 'diamante', v: 0, stk: 'efimero', left: 2 }]);
  run.talismans = [{ id: 'rubi', v: 0, stk: 'alquiler' }, { id: 'zafiro', v: 0 }];
  fuseTalismans(run, 'diamante');
  assert.equal(run.talismans[0].stk, 'alquiler');
});

test('un talismán de alquiler se vende por lo que costó (1)', () => {
  const run = newRun({ seed: 2 });
  run.coins = 0;
  run.talismans = [{ id: 'corona', v: 0, stk: 'alquiler', ed: 'policroma' }];
  assert.equal(sellTalisman(run, 0), 1);
  assert.equal(run.coins, 1);
});

test('ganar con un riesgo que no tenías abierto (del día o por código) no abre el siguiente', () => {
  const meta = { maxRisk: 1, winsByRisk: {}, winsByBolsa: {} };
  const run = newRun({ seed: 5, risk: 3 });
  run.sala = 8; run.ronda = 2;
  recordMeta(meta, run, { won: true, final: true }, 0);
  assert.equal(meta.maxRisk, 1);
  const r1 = newRun({ seed: 5, risk: 1 });
  r1.sala = 8; r1.ronda = 2;
  recordMeta(meta, r1, { won: true, final: true }, 0);
  assert.equal(meta.maxRisk, 2);
});

test('un código de reto con un riesgo cerrado no se puede jugar', () => {
  assert.match(codeLocked({ bi: 0, risk: 8, seed: 1 }, { maxRisk: 2 }), /riesgo 8/);
  assert.equal(codeLocked({ bi: 0, risk: 2, seed: 1 }, { maxRisk: 2 }), null);
});

test('los trofeos no se regalan por la bolsa o el desafío con que empiezas', () => {
  const minima = newRun({ bolsaId: 'minima', seed: 1 });
  assert.equal(check('f-trim', { run: minima }), false);
  minima.deck = minima.deck.slice(0, 15);
  assert.equal(check('f-trim', { run: minima }), true);
  assert.equal(check('f-mods', { run: newRun({ bolsaId: 'cristal', seed: 1 }) }), false);
  assert.equal(check('f-mods', { run: newRun({ challenge: 'neon', seed: 1 }) }), false);
  assert.equal(check('f-full', { run: newRun({ challenge: 'monje', seed: 1 }) }), false);
  assert.equal(check('f-rich', { run: newRun({ challenge: 'derroche', seed: 1 }) }), false);
  assert.equal(check('f-relic', { run: newRun({ bolsaId: 'relicario', seed: 1 }) }), false);
  const clasica = newRun({ seed: 1 });
  clasica.deck = clasica.deck.slice(0, 22);
  assert.equal(check('f-trim', { run: clasica }), true);
});
