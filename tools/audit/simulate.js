/**
 * Auditoría sin navegador: juega cada modo, cada constelación del Viaje y cada puzle con el
 * jugador automático y comprueba que no hay errores, que la partida termina cuando debe y que
 * los números (puntos, líneas, tiempo) son coherentes. Uso: node tools/audit/simulate.js
 */
import { MODES } from '../../src/modes/registry.js';
import { createGame, spawn, tick, hardDrop } from '../../src/core/game/index.js';
import { ALL_LEVELS } from '../../src/journey/catalog.js';
import { makeLevelMode } from '../../src/journey/mode/makeLevelMode.js';
import { ALL_PUZZLES } from '../../src/puzzles/registry.js';
import { makePuzzleMode } from '../../src/puzzles/makePuzzleMode.js';
import { aim } from './bot.js';

const DT = 1 / 60;

function seeded(seed) { return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }

export function play(mode, { maxPieces = 400, maxTime = 900, seed = 7, pace = 0, dumb = false } = {}) {
  const events = {};
  const g = createGame(mode, { emit: (n) => { events[n] = (events[n] || 0) + 1; }, rng: mode.createRng ? null : seeded(seed) });
  const problems = [];
  spawn(g);
  let pieces = 0, frames = 0;
  while (!g.over && g.time < maxTime && pieces < maxPieces) {
    if (g.cur && !g.clearing && (g.custom.__wait = (g.custom.__wait || 0) + DT) >= pace) {
      g.custom.__wait = 0;
      const id = g.cur;
      if (dumb || aim(g)) { hardDrop(g); pieces++; }
      if (g.cur === id) tick(g, DT);
    }
    tick(g, DT); frames++;
    if (frames > maxTime * 60 * 2) { problems.push('bucle sin avanzar'); break; }
    if (!Number.isFinite(g.score) || g.score < 0) { problems.push(`puntos raros ${g.score}`); break; }
    if (g.board.length !== 22 || g.board.some((r) => r.length !== 10)) { problems.push('tablero de tamaño incorrecto'); break; }
    if (!g.over && !g.cur && !g.clearing && !g.hooks.holdLock && frames % 600 === 0 && !g.custom.cascade) problems.push(`sin pieza activa en t=${g.time.toFixed(1)}`);
  }
  return { g, events, pieces, problems };
}

const rows = [];
const run = (label, mode, opts) => {
  try {
    const { g, events, pieces, problems } = play(mode, opts);
    rows.push({ label, over: g.over, won: g.won, score: g.score, lines: g.lines, time: +g.time.toFixed(1), pieces, problems: [...new Set(problems)].slice(0, 3).join('; ') });
  } catch (e) { rows.push({ label, error: e.stack.split('\n').slice(0, 3).join(' | ') }); }
};

const arg = process.argv[1].endsWith("simulate.js") ? process.argv[2] : "none";
if (arg === 'slow') for (const m of MODES) run(`lento ${m.id}`, m, { pace: 1.2, maxTime: 400, maxPieces: 1e9 });
if (arg === 'dumb') for (const m of MODES) run(`torpe ${m.id}`, m, { dumb: true, maxTime: 400, maxPieces: 1e9 });
if (arg === 'modes' || !arg) for (const m of MODES) run(`modo ${m.id}`, m);
if (false && process.argv[2] !== 'puzzles' && process.argv[2] !== 'journey') for (const m of MODES) run(`modo ${m.id}`, m);
if (!process.argv[2] || process.argv[2] === 'journey') for (const l of ALL_LEVELS) run(`viaje ${l.id}`, makeLevelMode(l), { maxTime: 600 });
if (!process.argv[2] || process.argv[2] === 'puzzles') for (const p of ALL_PUZZLES) run(`puzle ${p.id}`, makePuzzleMode(p), { maxTime: 300 });
for (const r of rows) console.log(JSON.stringify(r));
