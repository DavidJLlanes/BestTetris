import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawFrom } from '../../src/audio/songs/bag.js';
import { listForLevel, defaultListFor } from '../../src/config/music/modeLists.js';

const pool = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => ({ id }));

test('la lista aleatoria no repite hasta haber sonado todas, ni encadena la misma', () => {
  let last = null;
  for (let round = 0; round < 20; round++) {
    const seen = new Set();
    for (let i = 0; i < pool.length; i++) {
      const t = drawFrom('k', pool, last && last.id);
      assert.notEqual(t.id, last && last.id);
      assert.ok(!seen.has(t.id));
      seen.add(t.id); last = t;
    }
  }
});

test('una lista con una sola canción la repite (bucle)', () => {
  assert.equal(drawFrom('one', [{ id: 'x' }], 'x').id, 'x');
});

test('la música sube de intensidad con el nivel sin bajar nunca de la lista elegida', () => {
  assert.equal(listForLevel('calma', 1), 'calma');
  assert.equal(listForLevel('calma', 6), 'flujo');
  assert.equal(listForLevel('flujo', 11), 'energia');
  assert.equal(listForLevel('energia', 3), 'energia');
  assert.equal(listForLevel('flujo', 20), 'intensa');
  assert.equal(listForLevel('arcade', 20), 'arcade');
});

test('cada modo tiene su lista de serie', () => {
  assert.equal(defaultListFor({ id: 'zen' }), 'calma');
  assert.equal(defaultListFor({ id: 'pinball', arcade: true }), 'arcade');
  assert.equal(defaultListFor({ id: 'master' }), 'intensa');
});
