import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scoreCascade } from '../../src/fortuna/score/scoreCascade.js';
import { newRun } from '../../src/fortuna/run/newRun.js';
import { roundTarget } from '../../src/fortuna/run/roundTarget.js';
import { roundReward } from '../../src/fortuna/run/roundReward.js';
import { roundPieces } from '../../src/fortuna/run/roundPieces.js';
import { finishRound } from '../../src/fortuna/run/finishRound.js';
import { openStock, rerollPrice } from '../../src/fortuna/shop/rollShop.js';
import { buyItem } from '../../src/fortuna/shop/buyItem.js';
import { applyService } from '../../src/fortuna/shop/applyService.js';
import { rollPack } from '../../src/fortuna/shop/rollPack.js';
import { TALISMANS } from '../../src/fortuna/talismans/index.js';
import { RELIQUIAS } from '../../src/fortuna/reliquias/index.js';
import { GUARDIANS } from '../../src/fortuna/config/guardians.js';
import { TALISMAN_ICONS } from '../../src/fortuna/ui/icons/talismanIcons.js';

const ALL = new Set(TALISMANS.map((t) => t.id));
const levels = { simple: 1, doble: 1, triple: 1, cuadruple: 1, color: 1, giro: 1, escalera: 1, limpio: 1 };
const cells = (n) => Array.from({ length: n }, (_, x) => ({ x, y: 21, t: 'I', u: null }));
const play = (o = {}) => ({ lines: 1, kind: 'simple', cells: cells(10), color: false, clean: false, spin: false, streak: 0, piece: 'I', hard: true, fromHold: false, heightBefore: 3, heightAfter: 2, modCards: [], mods: [], modded: 0, nth: 0, ...o });
const state = (o = {}) => ({ levels, talismans: [], coins: 0, left: 10, deckSize: 28, rng: () => 0.9, ...o });

test('hay 89 talismanes (79 y 10 fusiones) con id único e icono que existe', () => {
  assert.equal(TALISMANS.length, 89);
  assert.equal(new Set(TALISMANS.map((t) => t.id)).size, 89);
  for (const t of TALISMANS) assert.ok(TALISMAN_ICONS[t.icon], `${t.id}: icono ${t.icon}`);
  for (const r of RELIQUIAS) assert.ok(TALISMAN_ICONS[r.icon], `${r.id}: icono ${r.icon}`);
  for (const [id, g] of Object.entries(GUARDIANS)) assert.ok(TALISMAN_ICONS[g.icon], `${id}: icono ${g.icon}`);
});

test('el Espejo copia al de su derecha y la Resonancia repite al de su izquierda', () => {
  const solo = scoreCascade(play(), state({ talismans: [{ id: 'rubi' }] })).mult;
  const espejo = scoreCascade(play(), state({ talismans: [{ id: 'espejo' }, { id: 'rubi' }] })).mult;
  assert.equal(espejo - 2, (solo - 2) * 2);
  const c = scoreCascade(play(), state({ talismans: [{ id: 'rubi' }, { id: 'resonancia' }] }));
  assert.equal(c.mult - 2, (solo - 2) * 2);
  assert.ok(c.steps.some((s) => /otra vez/.test(s.label)));
});

test('sellos: el rojo dobla la mejora, el dorado da monedas, el azul runas y el violeta niveles', () => {
  const p = play({ modCards: [{ u: 1, mod: 'neon', seal: 'rojo' }, { u: 2, mod: null, seal: 'dorado' }, { u: 3, mod: null, seal: 'azul' }, { u: 4, mod: null, seal: 'violeta' }], mods: ['neon'], modded: 1 });
  const c = scoreCascade(p, state());
  assert.equal(c.mult, 2 + 12);
  assert.equal(c.coins, 2);
  assert.equal(c.runas, 1);
  assert.deepEqual(c.levelUps, ['simple']);
  assert.equal(scoreCascade(p, state({ noMods: true })).mult, 2, 'El Llano apaga mejoras y sellos');
});

test('el taller sella piezas y duplicar copia el sello', () => {
  const run = newRun({ seed: 7 });
  const u = run.deck[0].u;
  assert.ok(applyService(run, { op: 'sellar', seal: 'azul' }, u));
  assert.equal(applyService(run, { op: 'sellar', seal: 'azul' }, u), false);
  assert.ok(applyService(run, { op: 'duplicar' }, u));
  assert.equal(run.deck[1].seal, 'azul');
});

test('reliquias: una por sala en la tienda, se compran y hacen efecto', () => {
  const run = newRun({ seed: 9 });
  run.phase = 'shop'; run.coins = 99;
  const shop = openStock(run, ALL);
  const i = shop.items.findIndex((it) => it.k === 'reliquia');
  assert.ok(i >= 0);
  assert.ok(buyItem(run, i).ok);
  assert.equal(run.relics.length, 1);
  run.shop = null;
  assert.equal(openStock(run, ALL).items.some((it) => it.k === 'reliquia'), false, 'ya compraste la de esta sala');
  const r2 = newRun({ seed: 9 });
  const p0 = roundPieces(r2, null);
  r2.relics = ['paciencia', 'escaparate', 'rebaja', 'sobrecito'];
  assert.equal(roundPieces(r2, null), p0 + 3);
  r2.shop = null;
  assert.equal(openStock(r2, ALL).items.filter((it) => it.k === 'talisman').length, 3);
  assert.equal(rerollPrice(r2), 1);
  assert.equal(rollPack(r2, 'runas', ALL).length, 4);
});

test('talismanes pasivos: Banquero, Tesorero y Temerario', () => {
  const run = newRun({ seed: 2 });
  run.coins = 40;
  const base = roundReward(run, { left: 0 }).total;
  run.talismans = [{ id: 'banquero', v: 0 }];
  assert.equal(roundReward(run, { left: 0 }).total, base + 2);
  run.coins = 12;
  run.talismans = [];
  const few = roundReward(run, { left: 0 }).total;
  run.talismans = [{ id: 'tesorero', v: 0 }];
  assert.equal(roundReward(run, { left: 0 }).total, few + 2);
  const p = roundPieces(run, null);
  run.talismans = [{ id: 'temerario', v: 0 }];
  assert.equal(roundPieces(run, null), p - 3);
});

test('la Copa de cristal puede romperse al ganar la ronda', () => {
  const run = newRun({ seed: 3 });
  run.talismans = [{ id: 'copa', v: 0, dead: true }];
  const out = finishRound(run, { won: true, left: 0, coins: 0, breaks: [], plays: 1, lines: 1, bestPlay: 1, bestName: 'x' });
  assert.deepEqual(out.broken, ['copa']);
  assert.equal(run.talismans.length, 0);
});

test('El Muro pide un 50 % más en su ronda', () => {
  const run = newRun({ seed: 1 });
  run.bosses[1] = 'simple';
  const t = roundTarget(run, 1, 2);
  run.bosses[1] = 'muro';
  const k = roundTarget(run, 1, 2) / t; // con el redondeo a cifras bonitas
  assert.ok(k > 1.45 && k < 1.6, String(k));
});

test('riesgos 6 a 8: menos recompensa, menos descartes y guardianes más duros', async () => {
  const { riskRules } = await import('../../src/fortuna/config/risks.js');
  const r8 = riskRules(8);
  assert.deepEqual([r8.rewardDelta, r8.discardsDelta, r8.bossMult], [-1, -1, 1.4]);
  const a = newRun({ seed: 1, risk: 5 }), b = newRun({ seed: 1, risk: 8 });
  b.bosses = { ...a.bosses };
  const k = roundTarget(b, 1, 2) / roundTarget(a, 1, 2);
  assert.ok(k > 1.3 && k < 1.5, String(k));
});

test('bolsas nuevas: sellada, rúnica y relicario', () => {
  assert.equal(newRun({ bolsaId: 'sellada' }).deck.filter((c) => c.seal).length, 4);
  const r = newRun({ bolsaId: 'runica', seed: 5 });
  assert.deepEqual([r.runas.length, r.runaSlots], [2, 3]);
  const q = newRun({ bolsaId: 'relicario', seed: 5 });
  assert.deepEqual([q.relics.length, q.coins], [1, 2]);
});

test('los guardianes duros no salen en las primeras salas', () => {
  for (let s = 1; s < 60; s++) {
    const run = newRun({ seed: s });
    assert.ok(!['manco', 'muro', 'silencio', 'llano'].includes(run.bosses[1]), run.bosses[1]);
  }
});

test('ediciones: suman aunque el talismán no se active y la Negativa no ocupa hueco', async () => {
  const { takeCard } = await import('../../src/fortuna/shop/takeCard.js');
  const c = scoreCascade(play(), state({ talismans: [{ id: 'gemelos', ed: 'holo' }, { id: 'rubi', ed: 'policroma' }] }));
  assert.equal(c.mult, (2 + 10 + 4) * 1.5);
  const run = newRun({ seed: 4 });
  run.slots = 1;
  assert.ok(takeCard(run, { k: 'talisman', id: 'rubi' }).ok);
  assert.equal(takeCard(run, { k: 'talisman', id: 'zafiro' }).ok, false);
  assert.ok(takeCard(run, { k: 'talisman', id: 'zafiro', ed: 'negativa' }).ok);
});

test('desafíos: reglas fijas y riesgo 1', async () => {
  const { DESAFIOS } = await import('../../src/fortuna/config/desafios.js');
  for (const d of DESAFIOS) assert.equal(newRun({ challenge: d.id, risk: 5, seed: 3 }).risk, 1);
  assert.ok(newRun({ challenge: 'neon' }).deck.every((c) => c.mod === 'neon'));
  assert.equal(newRun({ challenge: 'monje' }).levels.doble, 3);
  assert.equal(newRun({ challenge: 'trio' }).deck.length, 21);
  assert.deepEqual(newRun({ challenge: 'espejos' }).talismans.map((t) => t.id), ['espejo', 'gemelo', 'resonancia']);
});

test('runas arcanas: solo en el Sobre arcano y con su precio', async () => {
  const { ARCANAS, RUNAS, runaById } = await import('../../src/fortuna/runas/index.js');
  assert.equal(ARCANAS.length, 7);
  assert.ok(!RUNAS.some((r) => r.arcane));
  assert.ok(runaById('alma'));
  const run = newRun({ seed: 6 });
  assert.ok(rollPack(run, 'arcano', ALL).every((c) => runaById(c.id).arcane));
  run.coins = 9;
  assert.ok(runaById('ritual').use(run));
  assert.deepEqual([run.levels.simple, run.coins], [2, 4]);
  run.talismans = [{ id: 'rubi', v: 0 }];
  assert.ok(runaById('vacio').use(run));
  assert.deepEqual([run.talismans[0].ed, run.coins], ['negativa', 0]);
});

test('la sala 8 trae un gran guardián, y La Corona anula simples y dobles', async () => {
  const { guardianFor } = await import('../../src/fortuna/run/guardianFor.js');
  const { GUARDIANS } = await import('../../src/fortuna/config/guardians.js');
  for (let s = 1; s < 20; s++) { const run = newRun({ seed: s }); assert.ok(GUARDIANS[guardianFor(run, 8)].grand); assert.ok(!GUARDIANS[guardianFor(run, 7)].grand); }
  assert.equal(scoreCascade(play({ lines: 2, kind: 'doble', cells: cells(20) }), state({ noSimple: ['simple', 'doble'] })).total, 0);
});

test('pegatinas: el eterno no se vende, el efímero se gasta y el alquiler cobra', async () => {
  const { sellTalisman } = await import('../../src/fortuna/shop/sellTalisman.js');
  const run = newRun({ seed: 8, risk: 8 });
  run.talismans = [{ id: 'rubi', v: 0, stk: 'eterno' }, { id: 'zafiro', v: 0, stk: 'efimero', left: 1 }, { id: 'lupa', v: 0, stk: 'alquiler' }];
  assert.equal(sellTalisman(run, 0), 0);
  run.coins = 10;
  const r = roundReward(run, { left: 0 });
  assert.ok(r.rows.some(([k, v]) => k === 'Alquiler de talismanes' && v === -3));
  finishRound(run, { won: true, left: 0, coins: 0, breaks: [], plays: 1, lines: 1, bestPlay: 1, bestName: 'x' });
  assert.deepEqual(run.talismans.map((t) => t.id), ['rubi', 'lupa']);
  run.phase = 'shop'; run.shop = null;
  const items = openStock(run, ALL).items.filter((it) => it.k === 'talisman');
  for (const it of items) if (it.stk === 'alquiler') assert.equal(it.price, 1);
});

test('récords: el historial guarda la partida una vez y cuenta los favoritos', async () => {
  const { recordHistory } = await import('../../src/fortuna/flow/recordHistory.js');
  const meta = {}, run = newRun({ seed: 2 });
  run.talismans = [{ id: 'rubi', v: 0 }];
  recordHistory(meta, run, { final: true });
  run.sala = 9;
  recordHistory(meta, run, { won: false });
  assert.equal(meta.history.length, 1);
  assert.deepEqual([meta.history[0].sala, meta.history[0].won, meta.usedCount.rubi], [9, true, 1]);
});
