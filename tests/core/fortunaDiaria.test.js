import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailySetup } from '../../src/fortuna/daily/dailySetup.js';
import { runCode, parseRunCode } from '../../src/fortuna/daily/seedCode.js';
import { markDaily, recordDaily } from '../../src/fortuna/daily/markDaily.js';
import { BOLSAS } from '../../src/fortuna/config/bolsas.js';

test('la Fortuna del día es la misma para todos y cambia cada día', () => {
  assert.deepEqual(dailySetup('2026-12-04'), dailySetup('2026-12-04'));
  assert.notEqual(dailySetup('2026-12-04').seed, dailySetup('2026-12-05').seed);
  const d = dailySetup('2026-12-04');
  assert.ok(BOLSAS.some((b) => b.id === d.bolsaId) && d.risk >= 1 && d.risk <= 3);
});

test('el código de reto va y vuelve, y rechaza lo que no vale', () => {
  const code = runCode({ seed: 3456789012, risk: 5 }, 7);
  assert.deepEqual(parseRunCode(code.toLowerCase()), { seed: 3456789012, bi: 7, risk: 5 });
  for (const bad of ['', 'hola', 'ABC-19', 'ABC-10', 'ABCDEFGH-11', 'A B-11']) assert.equal(parseRunCode(bad), null, bad);
});

test('la racha diaria sube con días seguidos y vuelve a 1 si se salta uno', () => {
  const meta = {};
  markDaily(meta, '2026-12-01', '2026-11-30');
  markDaily(meta, '2026-12-02', '2026-12-01');
  markDaily(meta, '2026-12-02', '2026-12-01');
  assert.equal(meta.dailyStreak, 2);
  markDaily(meta, '2026-12-04', '2026-12-03');
  assert.equal(meta.dailyStreak, 1);
  assert.equal(meta.dailyBestStreak, 2);
});

test('se guarda la mejor marca de cada día', () => {
  const meta = {};
  recordDaily(meta, { daily: '2026-12-04', sala: 5 }, false);
  recordDaily(meta, { daily: '2026-12-04', sala: 3 }, true);
  assert.deepEqual(meta.dailyBest['2026-12-04'], { sala: 5, won: true });
});
