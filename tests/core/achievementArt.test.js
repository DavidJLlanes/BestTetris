import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { ACHIEVEMENTS } from '../../src/achievements/registry.js';

test('every achievement has its own WebP illustration', () => {
  const directory = new URL('../../assets/achievements/', import.meta.url);
  const files = new Set(readdirSync(directory).filter((name) => name.endsWith('.webp')));
  for (const { id } of ACHIEVEMENTS) assert.ok(files.has(`${id}.webp`), `${id} has no illustration`);
  const seen = new Map();
  for (const file of files) {
    const path = new URL(file, directory);
    const bytes = readFileSync(path);
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', `${file}: not a WebP file`);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', `${file}: not a WebP file`);
    const hash = createHash('sha256').update(bytes).digest('hex');
    assert.ok(!seen.has(hash), `${file} has the same illustration as ${seen.get(hash)}`);
    seen.set(hash, file);
  }
});

test('redesigned trophy atlas exports are distinct transparent 256px WebP images', () => {
  const source = new URL('../../assets/achievement-atlases/manifest.json', import.meta.url);
  const { sheets } = JSON.parse(readFileSync(source, 'utf8'));
  const ids = sheets.flatMap(({ ids }) => ids);
  assert.equal(ids.length, 139);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) {
    assert.ok(ACHIEVEMENTS.some((a) => a.id === id), `${id}: not in the achievement catalog`);
    const bytes = readFileSync(new URL(`../../assets/achievements/${id}.webp`, import.meta.url));
    assert.equal(bytes.toString('ascii', 12, 16), 'VP8X', `${id}: missing extended WebP header`);
    assert.ok(bytes[20] & 0x10, `${id}: missing transparency`);
    const width = 1 + bytes.readUIntLE(24, 3), height = 1 + bytes.readUIntLE(27, 3);
    assert.deepEqual([width, height], [256, 256], `${id}: wrong illustration size`);
  }
});

test('the trophy showcase atlas holds the complete 16-column collection with alpha', () => {
  const bytes = readFileSync(new URL('../../assets/achievements/trophy-atlas-v115.webp', import.meta.url));
  assert.equal(bytes.toString('ascii', 12, 16), 'VP8X');
  assert.ok(bytes[20] & 0x10, 'the showcase atlas must be transparent');
  assert.deepEqual([1 + bytes.readUIntLE(24, 3), 1 + bytes.readUIntLE(27, 3)], [16 * 112, Math.ceil(ACHIEVEMENTS.length / 16) * 112]);
});
