import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { TRACKS } from '../../src/config/music/tracks/index.js';
import { MUSIC_LISTS, listById } from '../../src/config/music/lists.js';

const root = new URL('../..', import.meta.url).pathname;

test('hay 40 canciones repartidas en sus listas', () => {
  assert.equal(TRACKS.length, 40);
  const count = (id) => TRACKS.filter((t) => t.list === id).length;
  assert.deepEqual(MUSIC_LISTS.map((l) => count(l.id)), [4, 6, 6, 6, 6, 8, 4]);
});

test('cada canción tiene su MP3 (2-5 MB), créditos y una licencia que permite usarla en el juego', () => {
  for (const t of TRACKS) {
    const file = `${root}music/${listById(t.list).folder}/${t.file}`;
    assert.ok(existsSync(file), file);
    const mb = statSync(file).size / 2 ** 20;
    assert.ok(mb > 2 && mb < 5, `${t.file}: ${mb.toFixed(1)} MB`);
    assert.match(t.file, /^\d\d-[a-z0-9-]+\.mp3$/);
    assert.ok(t.title && t.artist && t.url && t.licenseUrl, t.id);
    assert.match(t.license, /^(CC BY [34]\.0|CC0)$/);
    assert.doesNotMatch(t.licenseUrl, /-nc|-nd/);
  }
});

test('los ids son únicos y el menú tiene canción para cada pantalla', () => {
  assert.equal(new Set(TRACKS.map((t) => t.id)).size, TRACKS.length);
  for (const role of ['home', 'settings', 'results']) assert.ok(TRACKS.some((t) => t.list === 'menu' && t.role === role), role);
  assert.ok(TRACKS.filter((t) => t.list === 'especiales').every((t) => t.unlock));
});
