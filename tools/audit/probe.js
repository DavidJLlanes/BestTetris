/** Prueba una constelación con varias semillas: node tools/audit/probe.js id [intentos] */
import { getLevel } from '../../src/journey/catalog.js';
import { makeLevelMode } from '../../src/journey/mode/makeLevelMode.js';
import { play } from './simulate.js';
const [id, n = 10] = process.argv.slice(2);
const out = [];
for (let s = 1; s <= n; s++) { const { g } = play(makeLevelMode(getLevel(id)), { seed: s * 977, maxTime: 400, pace: Number(process.env.PACE || 0) }); out.push(`${g.won ? 'G' : 'P'}${g.lines}·${Math.round(g.time)}s`); }
console.log(id, out.join(' '));
if (process.env.SHOW) { const { g } = play(makeLevelMode(getLevel(id)), { seed: Number(process.env.SHOW), maxTime: 400 }); console.log(g.board.map((r) => r.map((c) => (c ? c[0] : '.')).join('')).join('\n')); }
