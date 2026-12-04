import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newRun } from '../../src/fortuna/run/newRun.js';
import { TALISMANS, talismanById } from '../../src/fortuna/talismans/index.js';
import { RECIPES } from '../../src/fortuna/talismans/fusions.js';
import { fuseTalismans } from '../../src/fortuna/shop/fuseTalismans.js';
import { fusionsReady, fusionPartner } from '../../src/fortuna/shop/fusionsReady.js';
import { pickTalismans } from '../../src/fortuna/shop/pickTalismans.js';

test('cada receta usa dos talismanes que existen y no son fusiones', () => {
  for (const r of RECIPES) for (const id of [r.a, r.b]) assert.ok(talismanById(id) && talismanById(id).rarity < 4, `${r.id}: ${id}`);
  assert.equal(new Set(RECIPES.flatMap((r) => [r.a, r.b])).size, RECIPES.length * 2);
});

test('la fusión hace lo de los dos y además ×1,5', () => {
  const e = talismanById('diamante').apply({ play: {} }, {});
  assert.deepEqual(e, { pts: 40, mult: 4, x: 1.5, coins: 0 });
});

test('fundir junta los dos en un hueco, cobra y guarda la mejor edición y el eterno', () => {
  const run = newRun({ seed: 2 });
  run.coins = 9;
  run.talismans = [{ id: 'lupa', v: 0 }, { id: 'zafiro', v: 0, ed: 'holo' }, { id: 'rubi', v: 0, stk: 'eterno', ed: 'brillante' }];
  assert.equal(fusionsReady(run).map((r) => r.id).join(), 'diamante');
  assert.ok(fuseTalismans(run, 'diamante').ok);
  assert.deepEqual(run.talismans, [{ id: 'lupa', v: 0 }, { id: 'diamante', v: 0, ed: 'holo', stk: 'eterno' }]);
  assert.equal(run.coins, 4);
  assert.equal(fuseTalismans(run, 'diamante').ok, false);
});

test('el escaparate avisa del compañero y nunca ofrece fusiones', () => {
  const run = newRun({ seed: 4 });
  run.talismans = [{ id: 'rubi', v: 0 }];
  assert.equal(fusionPartner(run, 'zafiro').id, 'diamante');
  assert.equal(fusionPartner(run, 'lupa'), null);
  const all = new Set(TALISMANS.map((t) => t.id));
  for (let s = 0; s < 30; s++) { run.seed = s; for (const t of pickTalismans(run, 3, all)) assert.ok(t.rarity < 4); }
});
