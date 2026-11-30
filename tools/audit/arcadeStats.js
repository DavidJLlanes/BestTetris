/** Juega los modos Arcade nuevos con el jugador automático a ritmo humano y resume sus números. Uso: node tools/audit/arcadeStats.js x [ids] */
import { getMode } from '../../src/modes/registry.js';
import { play } from './simulate.js';

const ids = (process.argv[3] || 'climb,meteor,pinball,frog').split(',');
for (const id of ids) for (const pace of [0.9]) for (const seed of [3, 7]) {
  const { g, events, pieces, problems } = play(getMode(id), { pace, seed, maxTime: 300, maxPieces: 1e9 });
  const ev = Object.entries(events).filter(([k]) => !['lock', 'move', 'spawn', 'softDrop', 'rotate', 'hardDrop'].includes(k)).map(([k, v]) => `${k}:${v}`).join(' ');
  console.log(id, `ritmo ${pace}`, `semilla ${seed}`, `t=${g.time.toFixed(0)}`, `pts=${g.score}`, `lin=${g.lines}`, `nv=${g.level}`, JSON.stringify(g.stats).replace(/"(pieces|quads|tspins|maxCombo|perfectClears|holds|b2bMax|b2bChain|undos|undoPoints)":\d+,?/g, ''), problems.join(';'));
  if (process.env.EV) console.log('  ', ev);
}
