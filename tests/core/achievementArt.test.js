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
