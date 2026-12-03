import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scoreCascade } from '../../src/fortuna/score/scoreCascade.js';
import { describePlay } from '../../src/fortuna/score/describePlay.js';
import { newRun } from '../../src/fortuna/run/newRun.js';
import { roundTarget } from '../../src/fortuna/run/roundTarget.js';
import { roundReward } from '../../src/fortuna/run/roundReward.js';
import { finishRound } from '../../src/fortuna/run/finishRound.js';
import { nextRound } from '../../src/fortuna/run/nextRound.js';
import { openStock, reroll } from '../../src/fortuna/shop/rollShop.js';
import { buyItem } from '../../src/fortuna/shop/buyItem.js';
import { sellTalisman } from '../../src/fortuna/shop/sellTalisman.js';
import { makeRoundMode } from '../../src/fortuna/round/makeRoundMode.js';
import { createGame, spawn, hardDrop } from '../../src/core/game/index.js';
import { TALISMANS } from '../../src/fortuna/talismans/index.js';
import { ACHIEVEMENTS } from '../../src/achievements/registry.js';
import { BOLSAS } from '../../src/fortuna/config/bolsas.js';
import { mergeFortuna } from '../../src/sync/merge/rules/mergeFortuna.js';
import { playRun } from '../../tools/audit/fortunaSim.js';

const ALL = new Set(TALISMANS.map((t) => t.id));
const levels = { simple: 1, doble: 1, triple: 1, cuadruple: 1, color: 1, giro: 1, escalera: 1, limpio: 1 };
const cells = (n, t = 'I') => Array.from({ length: n }, (_, x) => ({ x, y: 21, t, u: null }));
const play = (o = {}) => ({ lines: 1, kind: 'simple', cells: cells(10), color: false, clean: false, spin: false, streak: 0, piece: 'I', hard: true, fromHold: false, heightBefore: 3, heightAfter: 2, modCards: [], mods: [], modded: 0, nth: 0, ...o });
const state = (o = {}) => ({ levels, talismans: [], coins: 0, left: 10, deckSize: 28, rng: () => 0.9, ...o });

test('una simple: (20 + 10 bloques × 5) × 2 = 140', () => {
  const c = scoreCascade(play(), state());
  assert.equal(c.total, 140);
  assert.equal(c.steps[0].label, 'Simple');
});

test('las jugadas extra multiplican entre sí y nombran la jugada', () => {
  const p = play({ lines: 4, kind: 'cuadruple', cells: cells(40), color: true, spin: true });
  assert.equal(describePlay(p), 'Cuádruple de color · Giro final');
  const c = scoreCascade(p, state());
  assert.equal(c.mult, 8 * 2 * 1.5);
  assert.equal(c.pts, 160 + 200 + 40 + 30);
});

test('los talismanes se aplican de izquierda a derecha y los silenciados no cuentan', () => {
  const t = [{ id: 'corona' }, { id: 'rubi' }];
  assert.equal(scoreCascade(play(), state({ talismans: t })).mult, 2 * 2 + 4);
  assert.equal(scoreCascade(play(), state({ talismans: t, mute: 1 })).mult, 6);
});

test('las piezas mejoradas: oro da monedas y el cristal puede romperse', () => {
  const p = play({ modCards: [{ u: 1, mod: 'oro' }, { u: 2, mod: 'cristal' }], mods: ['oro', 'cristal'], modded: 2 });
  const c = scoreCascade(p, state({ rng: () => 0.1 }));
  assert.equal(c.coins, 3);
  assert.deepEqual(c.breaks, [2]);
  assert.deepEqual(scoreCascade(p, state({ rng: () => 0.1, talismans: [{ id: 'vidriero' }] })).breaks, []);
});

test('el guardián Exigente anula las simples', () => assert.equal(scoreCascade(play(), state({ noSimple: true })).total, 0));

test('objetivos crecientes por ronda y sala, y más con riesgo 3', () => {
  const run = newRun({ seed: 1 });
  run.bosses[1] = 'simple';
  assert.deepEqual([0, 1, 2].map((r) => roundTarget(run, 1, r)), [600, 900, 1200]);
  assert.ok(roundTarget(run, 8, 2) > roundTarget(run, 7, 2));
  assert.equal(roundTarget(newRun({ seed: 1, risk: 3 }), 1, 0), 750);
});

test('las bolsas iniciales tienen sus piezas y mejoras', () => {
  assert.equal(newRun({ bolsaId: 'clasica' }).deck.length, 28);
  assert.equal(newRun({ bolsaId: 'minima' }).deck.length, 21);
  assert.equal(newRun({ bolsaId: 'cristal' }).deck.filter((c) => c.mod === 'cristal').length, 7);
  assert.equal(newRun({ bolsaId: 'dorada' }).coins, 10);
  assert.equal(newRun({ bolsaId: 'caotica', unlocked: ALL }).talismans.length, 1);
});

test('monedas de ronda: recompensa, piezas sin usar e intereses', () => {
  const run = newRun({ seed: 2 });
  run.coins = 12;
  const r = roundReward(run, { left: 7 });
  assert.equal(r.total, 3 + 2 + 2);
});

test('ganar lleva a la tienda, comprar y vender cuadra, y perder acaba la partida', () => {
  const run = newRun({ seed: 3 });
  const res = { won: true, left: 0, coins: 0, breaks: [], plays: 2, lines: 4, bestPlay: 500, bestName: 'Doble' };
  assert.equal(finishRound(run, res).won, true);
  assert.equal(run.phase, 'shop');
  run.coins = 50;
  const shop = openStock(run, ALL);
  assert.equal(shop.items.length, 9);
  const i = shop.items.findIndex((it) => it.k === 'talisman');
  const price = shop.items[i].price;
  assert.ok(buyItem(run, i).ok);
  assert.equal(run.coins, 50 - price);
  assert.equal(buyItem(run, i).reason, 'sold');
  const p = shop.items.findIndex((it) => it.k === 'prisma');
  buyItem(run, p);
  assert.equal(run.levels[shop.items[p].play], 2);
  const s = shop.items.findIndex((it) => it.op === 'mejorar');
  assert.ok(buyItem(run, s, run.deck[0].u).ok);
  assert.equal(run.deck[0].mod, shop.items[s].mod);
  assert.ok(reroll(run, ALL));
  const before = run.coins;
  assert.ok(sellTalisman(run, 0) > 0 && run.coins > before);
  nextRound(run);
  assert.deepEqual([run.sala, run.ronda, run.phase], [1, 1, 'intro']);
  finishRound(run, { ...res, won: false });
  assert.equal(run.phase, 'over');
});

test('una ronda real: la bolsa limita las piezas y la partida guardada no cambia a medias', () => {
  const run = newRun({ seed: 4 });
  const g = createGame(makeRoundMode(run), { rng: () => 0.5 });
  spawn(g);
  let n = 0;
  while (!g.over && n++ < 200) { hardDrop(g); while (g.clearing) { g.clearing.t = 1; g.custom.holdT = 0; } }
  assert.ok(g.over);
  assert.ok(g.stats.pieces <= 24);
  assert.equal(g.score, 0, 'soltar de golpe no da puntos en Fortuna');
  assert.equal(run.phase, 'intro');
});

test('el jugador automático pasa salas (la dificultad no es imposible)', () => {
  const r = playRun(101);
  assert.ok(r.sala >= 2, `solo llegó a la sala ${r.sala}`);
});

test('talismanes y bolsas que piden trofeo usan trofeos que existen', () => {
  const ids = new Set(ACHIEVEMENTS.map((a) => a.id));
  for (const x of [...TALISMANS, ...BOLSAS]) if (x.unlock) assert.ok(ids.has(x.unlock), `${x.id} → ${x.unlock}`);
});

test('fusión de dos dispositivos: marcas al máximo y la partida más reciente', () => {
  const a = { run: { saved: 5, sala: 2 }, meta: { bestSala: 4, wins: 1 } };
  const b = { run: { saved: 9, sala: 6 }, meta: { bestSala: 2, wins: 3 } };
  const m = mergeFortuna(a, b);
  assert.equal(m.run.sala, 6);
  assert.deepEqual([m.meta.bestSala, m.meta.wins], [4, 3]);
});
