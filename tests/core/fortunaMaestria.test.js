import { test } from 'node:test';
import assert from 'node:assert/strict';
import { masteryLevel, nextStep } from '../../src/fortuna/mastery/masteryLevel.js';
import { addMastery, masterySnapshot } from '../../src/fortuna/mastery/addMastery.js';
import { talismanPrice } from '../../src/fortuna/shop/talismanPrice.js';
import { talismanById } from '../../src/fortuna/talismans/index.js';
import { newRun } from '../../src/fortuna/run/newRun.js';

test('las estrellas llegan a las 5, 15 y 40 rondas ganadas', () => {
  assert.deepEqual([0, 4, 5, 14, 15, 39, 40, 99].map(masteryLevel), [0, 0, 1, 1, 2, 2, 3, 3]);
  assert.equal(nextStep(7), 15);
  assert.equal(nextStep(40), null);
});

test('cada ronda ganada suma a los talismanes que llevas y avisa al ganar estrella', () => {
  const meta = { mastery: { rubi: 4 } };
  const up = addMastery(meta, { talismans: [{ id: 'rubi' }, { id: 'lupa' }, { id: 'rubi' }] });
  assert.deepEqual(meta.mastery, { rubi: 5, lupa: 1 });
  assert.deepEqual(up, [{ id: 'rubi', stars: 1 }]);
  assert.deepEqual(masterySnapshot(meta), { rubi: 1 });
});

test('cada estrella abarata el talismán 1 moneda en la tienda', () => {
  const run = newRun({ seed: 1 }), t = talismanById('corona');
  const base = talismanPrice(run, t);
  run.masteryLv = { corona: 3 };
  assert.equal(talismanPrice(run, t), base - 3);
});
