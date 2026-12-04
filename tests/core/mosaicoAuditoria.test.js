import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanMosaico } from '../../src/mosaico/store/clean/cleanMosaico.js';
import { mergeMosaico } from '../../src/sync/merge/rules/mergeMosaico.js';
import { getMosaico } from '../../src/mosaico/store/mosaicoStore.js';
import { winDaily } from '../../src/mosaico/daily/winDaily.js';
import { dailyKey } from '../../src/fortuna/daily/dailyKey.js';
import { createGame } from '../../src/mosaico/core/game/createGame.js';
import { playPiece } from '../../src/mosaico/core/game/playPiece.js';
import { makePiece } from '../../src/mosaico/core/shapes/makePiece.js';
import { mosaicoXp } from '../../src/progress/mosaicoXp.js';
import { buyBoost } from '../../src/mosaico/store/buyBoost.js';
import { coins } from '../../src/mosaico/store/coins.js';
import { applyBoost } from '../../src/mosaico/core/boost/applyBoost.js';

test('un progreso importado o de la cuenta no cuela estrellas, niveles, monedas ni textos raros', () => {
  const d = cleanMosaico({
    levels: { 1: 3, 2: 99, 0: 3, 301: 3, abc: 2, 5: 'x', 6: -1, 7: 2.7 },
    earned: '99999', spent: -5, got: { hammer: 3, oro: 9 }, used: { hammer: NaN },
    venues: { 0: { 0: 1, 1: 7, 9: 1 }, 50: { 0: 1 }, x: {} },
    album: { '2026-12': 99, hola: 3 }, dailyLast: '<b>', dailyStreak: 'mucho', dailyPick: { key: '2026-12-04', n: 999 },
    best: { free: Infinity }, stats: { games: 4, lines: 'x' }, tutorial: 1,
  });
  assert.deepEqual(d.levels, { 1: 3, 2: 3, 7: 2 });
  assert.equal(d.earned, 0); assert.equal(d.spent, 0);
  assert.deepEqual(d.got, { hammer: 3 }); assert.deepEqual(d.used, {});
  assert.deepEqual(d.venues, { 0: { 0: 1, 1: 1 } });
  assert.deepEqual(d.album, { '2026-12': 20 });
  assert.equal(d.dailyLast, undefined); assert.equal(d.dailyStreak, 0); assert.equal(d.dailyPick, undefined);
  assert.equal(d.best.free, 0); assert.deepEqual(d.stats, { games: 4 }); assert.equal(d.tutorial, 1);
  assert.deepEqual(cleanMosaico('nada'), cleanMosaico(null));
});

test('fusionar el reto del día: la fecha más nueva lleva su racha y su nivel fijado', () => {
  const a = { dailyLast: '2026-12-03', dailyStreak: 3, dailyBestStreak: 3, dailyPick: { key: '2026-12-03', n: 9 }, earned: 50 };
  const b = { dailyLast: '2026-12-04', dailyStreak: 1, dailyBestStreak: 10, dailyPick: { key: '2026-12-04', n: 2 }, earned: 80 };
  for (const m of [mergeMosaico(a, b), mergeMosaico(b, a)]) {
    assert.equal(m.dailyLast, '2026-12-04'); // antes se quedaba con la de este dispositivo y dejaba cobrar otra vez hoy
    assert.equal(m.dailyStreak, 1);          // y la racha no se infla con la de otro día
    assert.equal(m.dailyBestStreak, 10);
    assert.deepEqual(m.dailyPick, { key: '2026-12-04', n: 2 });
    assert.equal(m.earned, 80);
  }
  assert.equal(mergeMosaico({ dailyLast: '2026-12-04', dailyStreak: 2 }, { dailyLast: '2026-12-04', dailyStreak: 5 }).dailyStreak, 5);
  assert.deepEqual(mergeMosaico(null, { earned: 1 }), { earned: 1 });
  assert.deepEqual(mergeMosaico('roto', { earned: 1 }), { earned: 1 });
});

test('el reto del día se cobra una vez por día, también si se gana pasada la medianoche', () => {
  const d = getMosaico();
  Object.assign(d, { dailyLast: dailyKey(-2), dailyStreak: 4 });
  const late = winDaily(dailyKey(-1)); // empezado ayer, ganado hoy
  assert.equal(late.first, true); assert.equal(late.streak, 5);
  assert.equal(winDaily(dailyKey(-1)).first, false);
  const today = winDaily(dailyKey());
  assert.equal(today.first, true); assert.equal(today.streak, 6);
  assert.equal(winDaily(dailyKey()).first, false);
  assert.equal(winDaily(dailyKey(-1)).first, false); // ya no se puede volver atrás
  const old = winDaily(dailyKey(-3));
  assert.equal(old.first, false); assert.equal(old.late, true);
});

test('si la pieza que gana el nivel también hace estallar una bomba, se gana', () => {
  const g = createGame({ seed: 1, pieces: 10, goals: [{ kind: 'lines', need: 1 }], preset: { 0: 'J', 1: 'J', 2: 'J', 3: 'J', 4: 'J', 5: 'J', 6: 'J' }, tiles: { 60: { k: 'bomb', n: 1 } } });
  g.tray[0] = makePiece('uno');
  playPiece(g, 0, 7, 0);
  assert.equal(g.won, true); assert.equal(g.end, 'win');
});

test('Mosaico da experiencia al perfil (menos si se deshizo) y la tienda no vende potenciadores sin abrir', () => {
  const g = { lines: 10, placed: 30, time: 120, won: true };
  assert.equal(mosaicoXp(g), 200);
  assert.equal(mosaicoXp({ ...g, undos: 1 }), 100);
  assert.equal(mosaicoXp({ lines: 0, placed: 0 }), 1);
  const before = coins();
  assert.equal(buyBoost('blast'), false); // se abre en el nivel 66
  assert.equal(coins(), before);
});

test('el comodín conserva la gema de la pieza', () => {
  const g = createGame({ seed: 2, pieces: 10, goals: [{ kind: 'gems', need: 1 }] });
  g.tray[0] = { ...makePiece('barra'), gem: 2 };
  applyBoost(g, 'wild', { slot: 0 });
  assert.equal(g.tray[0].shape, 'uno');
  assert.equal(g.tray[0].gem, 0);
});
