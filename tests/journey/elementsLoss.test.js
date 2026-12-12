import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crackDust } from '../../src/journey/elements/crackDust.js';
import { swallowRows } from '../../src/journey/elements/swallowRows.js';
import { newCounters } from '../../src/journey/goals/counters.js';

const game = (rows) => ({ board: rows.map((r) => r.split('').map((c) => (c === '.' ? null : c))), custom: { j: newCounters() }, emit() {} });

test('un agujero negro en una fila con polvo no desaparece al agrietarse el polvo', () => {
  const g = game(['..........', 'GGDGGHGGGG']);
  assert.deepEqual(crackDust(g, [1]), [1]);
  assert.equal(g.board[1][5], 'H', 'el agujero sigue para cerrarse cuando la fila se vaya');
  assert.equal(g.board[1][2], 'd');
});

test('lo que se traga un agujero negro cuenta para los objetivos', () => {
  const g = game(['..........', 'GGGGHGGGGG', 'GAGHGdGGG.']);
  const gone = swallowRows(g, [1]);
  assert.deepEqual(gone, [1, 2]);
  assert.equal(g.custom.j.holes, 2, 'el agujero de la fila tragada también se cierra');
  assert.equal(g.custom.j.astros, 1);
  assert.equal(g.custom.j.dust, 1);
});

test('una fila que ya se limpiaba no se cuenta dos veces al tragarla', () => {
  const g = game(['GGGGHGGGGG', 'GAGGGGGGGG']);
  swallowRows(g, [0, 1]);
  assert.equal(g.custom.j.holes, 1);
  assert.equal(g.custom.j.astros, 0, 'los astros de la fila 1 ya los cuenta quien limpia la fila');
});

test('una lluvia de estrellas solo se abre cuando el camino ya ha presentado lo que trae', async () => {
  const { lockReason, eventGate } = await import('../../src/journey/progress/unlocks.js');
  const { MAIN, EVENTS } = await import('../../src/journey/catalog.js');
  const won = (ids) => ({ levels: Object.fromEntries(ids.map((id) => [id, { stars: 1 }])) });
  const tucan = EVENTS.find((l) => l.id === 'tucan');
  assert.equal(eventGate(tucan).id, 'libra', 'los agujeros negros se presentan en Libra');
  assert.ok(lockReason(tucan, won([MAIN[5].id])), 'tras el Dragón todavía no');
  assert.equal(lockReason(tucan, won([MAIN[5].id, 'libra'])), null);
  for (const ev of EVENTS) assert.ok(MAIN.indexOf(eventGate(ev)) >= 18, `${ev.id}: las fugaces llegan en Otoño`);
});
