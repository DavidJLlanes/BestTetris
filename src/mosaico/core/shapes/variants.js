import { parseRows } from './parseRows.js';
import { normalize } from './normalize.js';
import { rotateCells } from './rotateCells.js';

const cache = new Map();

/** Orientaciones distintas de una forma (1, 2 o 4), en el orden en que se gira. */
export function variants(rows) {
  const key = rows.join('/');
  if (cache.has(key)) return cache.get(key);
  const out = [];
  let c = normalize(parseRows(rows));
  for (let i = 0; i < 4; i++) {
    if (!out.some((v) => JSON.stringify(v) === JSON.stringify(c))) out.push(c);
    c = rotateCells(c);
  }
  cache.set(key, out);
  return out;
}
