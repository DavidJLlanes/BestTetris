import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newRun } from '../../src/fortuna/run/newRun.js';
import { finishRound } from '../../src/fortuna/run/finishRound.js';
import { contractFor } from '../../src/fortuna/contratos/contractFor.js';
import { roundSummary } from '../../src/fortuna/contratos/roundSummary.js';
import { CONTRATOS, contratoById } from '../../src/fortuna/config/contratos.js';

const win = (o = {}) => ({ won: true, left: 0, coins: 0, breaks: [], plays: 1, lines: 1, bestPlay: 10, bestName: 'Simple', ...o });

test('cada ronda tiene su contrato fijo y el tutorial no lleva', () => {
  const run = newRun({ seed: 9 });
  assert.equal(contractFor(run, 2, 1), contractFor(run, 2, 1));
  const ids = new Set();
  for (let s = 1; s <= 40; s++) for (let r = 0; r < 3; r++) ids.add(contractFor(run, s, r).id);
  assert.equal(ids.size, CONTRATOS.length);
  assert.equal(contractFor({ ...run, tutorial: true }), null);
});

test('los contratos miran el resumen de la ronda', () => {
  const s = roundSummary({ kinds: { doble: 3, triple: 1 }, maxStreak: 2, colors: 0, discarded: 0, lines: 9, plays: 4, bestPlay: 900, target: 2000 }, 5);
  const ok = CONTRATOS.filter((k) => k.met(s)).map((k) => k.id).sort();
  assert.deepEqual(ok, ['dobles', 'escalera', 'golpe', 'limpio', 'sobra', 'triple']);
});

test('cumplir el contrato paga sus monedas y lleva la racha', () => {
  const a = newRun({ seed: 3 }), b = newRun({ seed: 3 });
  const ra = finishRound(a, win({ contract: 'cuadruple' })), rb = finishRound(b, win());
  assert.equal(ra.reward.total - rb.reward.total, contratoById('cuadruple').reward);
  assert.equal(a.contractStreak, 1);
  assert.equal(b.contractStreak, 0);
  assert.equal(ra.contract, 'cuadruple');
});
