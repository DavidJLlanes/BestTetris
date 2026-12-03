import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newRun } from '../../src/fortuna/run/newRun.js';
import { makeRoundMode } from '../../src/fortuna/round/makeRoundMode.js';
import { createGame, spawn, hardDrop } from '../../src/core/game/index.js';
import { discardPiece } from '../../src/fortuna/round/discardPiece.js';
import { useRunaRound } from '../../src/fortuna/round/useRunaRound.js';
import { useRunaShop } from '../../src/fortuna/flow/useRunaShop.js';
import { skipRound } from '../../src/fortuna/run/skipRound.js';
import { rollPack } from '../../src/fortuna/shop/rollPack.js';
import { takeCard } from '../../src/fortuna/shop/takeCard.js';
import { scoreCascade } from '../../src/fortuna/score/scoreCascade.js';
import { RUNAS } from '../../src/fortuna/runas/index.js';
import { TALISMANS } from '../../src/fortuna/talismans/index.js';

const ALL = new Set(TALISMANS.map((t) => t.id));
const round = (run) => { const g = createGame(makeRoundMode(run), { rng: () => 0.5 }); spawn(g); return g; };

test('descartar cambia la pieza sin gastar piezas de la ronda, y se acaban', () => {
  const g = round(newRun({ seed: 5 }));
  const left = () => g.custom.limit - g.stats.pieces;
  const before = left();
  for (let i = 0; i < 3; i++) assert.ok(discardPiece(g));
  assert.equal(left(), before);
  assert.equal(discardPiece(g), false);
  let n = 0;
  while (!g.over && n++ < 100) { g.board.forEach((r) => r.fill(null)); hardDrop(g); while (g.clearing) { g.clearing.t = 1; g.custom.holdT = 0; } }
  assert.equal(g.stats.pieces, 24, 'se juegan las 24 piezas aunque hubiera descartes');
});

test('las runas de ronda hacen efecto y se gastan; la de piezas da 4 más', () => {
  const run = newRun({ seed: 6 });
  run.runas = ['reloj', 'eco'];
  const g = round(run);
  assert.ok(useRunaRound(g, 0));
  assert.equal(g.custom.limit, 28);
  assert.deepEqual(g.custom.run.runas, ['eco']);
  assert.ok(useRunaRound(g, 0));
  assert.equal(g.custom.boost.x, 3);
  let n = 0;
  while (!g.over && n++ < 100) { g.board.forEach((r) => r.fill(null)); hardDrop(g); while (g.clearing) { g.clearing.t = 1; g.custom.holdT = 0; } }
  assert.equal(g.stats.pieces, 28);
});

test('el eco rúnico y la hoguera entran en la cuenta', () => {
  const play = { lines: 1, kind: 'simple', cells: Array(10).fill({ t: 'G' }), color: false, clean: false, spin: false, streak: 0, mods: [], modCards: [], modded: 0, nth: 0, heightBefore: 3, heightAfter: 2 };
  const base = scoreCascade(play, { levels: {}, talismans: [], boost: { x: 1, round: 0 } });
  const boosted = scoreCascade(play, { levels: {}, talismans: [], boost: { x: 3, round: 10 } });
  assert.equal(boosted.total, base.pts * (base.mult + 10) * 3);
});

test('runas de entre rondas: mejoran la bolsa y se gastan; las de ronda no se usan fuera', () => {
  const run = newRun({ seed: 7 });
  run.runas = ['alquimia', 'varita'];
  assert.ok(useRunaShop(run, 0).ok);
  assert.equal(run.deck.filter((c) => c.mod === 'oro').length, 3);
  assert.equal(useRunaShop(run, 0).reason, 'round');
  assert.ok(RUNAS.every((r) => r.name && r.desc && typeof r.use === 'function'));
});

test('saltar una ronda da su vale y pasa a la siguiente; al guardián no se le salta', () => {
  const run = newRun({ seed: 8 });
  const coins = run.coins;
  const v = skipRound(run);
  assert.ok(v);
  assert.equal(run.ronda, 1);
  skipRound(run);
  assert.equal(run.ronda, 2);
  assert.equal(skipRound(run), null);
  assert.equal(run.stats.skips, 2);
  assert.ok(run.coins >= coins);
});

test('los sobres traen 3 cartas distintas y quedarse una respeta los huecos', () => {
  const run = newRun({ seed: 9 });
  for (const kind of ['runas', 'talismanes', 'prismas']) {
    const cards = rollPack(run, kind, ALL);
    assert.equal(cards.length, 3);
    assert.equal(new Set(cards.map((c) => c.id)).size, 3);
  }
  run.runas = ['tesoro', 'poda'];
  assert.equal(takeCard(run, { k: 'runa', id: 'eco' }).reason, 'runas');
  assert.ok(takeCard(run, { k: 'prisma', id: 'doble' }).ok);
  assert.equal(run.levels.doble, 2);
});
