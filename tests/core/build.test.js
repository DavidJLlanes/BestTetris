import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { sourceHash } from '../../tools/build/sourceHash.js';

const root = new URL('../..', import.meta.url).pathname;
const built = JSON.parse(readFileSync(`${root}dist/build.json`, 'utf8'));

test('la versión publicada está al día con dev.html, src y styles (si falla: npm run build)', () => {
  assert.equal(built.source, sourceHash(root));
});

test('index.html y el service worker apuntan a archivos de dist que existen', () => {
  const html = readFileSync(`${root}index.html`, 'utf8');
  const sw = readFileSync(`${root}sw.js`, 'utf8');
  for (const f of [built.css, built.entry, ...built.chunks, built.worker]) {
    assert.ok(existsSync(`${root}${f}`), f);
    assert.ok(sw.includes(`./${f}`), `sw.js: ${f}`);
  }
  for (const f of [built.css, built.entry, ...built.chunks]) assert.ok(html.includes(f), `index.html: ${f}`);
  assert.ok(!html.includes('src="src/'), 'index.html no debe cargar módulos sueltos');
});
