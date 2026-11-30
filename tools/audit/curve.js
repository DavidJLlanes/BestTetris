/**
 * Curva de dificultad: juega un modo con tres perfiles de jugador (experto, medio y novato, que a
 * veces coloca mal) y varias semillas, y resume cuánto aguanta, hasta qué nivel llega y cuándo.
 * Uso: node tools/audit/curve.js <id> [segundos] [semillas]   (una línea JSON por partida)
 */
import { getMode } from '../../src/modes/registry.js';
import { createGame, spawn, tick, hardDrop } from '../../src/core/game/index.js';
import { placements } from '../../src/puzzles/solver/placements.js';
import { aim, quiet } from './bot.js';

const DT = 1 / 60;
// shots: probabilidad de girar una vez sobre su sitio antes de soltar (en Invasión girar dispara)
const PROFILES = { experto: { pace: 0.45, noise: 0, shots: 1 }, medio: { pace: 0.9, noise: 0.08, shots: 0.8 }, novato: { pace: 1.4, noise: 0.25, shots: 0.6 } };

function seeded(seed) { return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }

/** Coloca mal a propósito: una posición alcanzable al azar. */
function aimRandom(g, rnd) {
  const all = placements(quiet(g, g.board, { ...g.cur }));
  if (!all.length) return false;
  const s = all[Math.floor(rnd() * all.length)];
  Object.assign(g.cur, { x: s.cur.x, y: s.cur.y, rot: s.cur.rot });
  return true;
}

export function playCurve(mode, { pace, noise, shots = 0, seed, maxTime }) {
  const errs = [];
  const g = createGame(mode, { emit: () => {}, rng: mode.createRng ? null : seeded(seed) });
  const rnd = seeded(seed * 31 + 5);
  const levelAt = {};
  spawn(g);
  let wait = 0, frames = 0;
  try {
    while (!g.over && g.time < maxTime) {
      if (g.cur && !g.clearing && (wait += DT) >= pace) {
        wait = 0;
        const id = g.cur;
        if (rnd() < noise ? aimRandom(g, rnd) : aim(g)) {
          if (g.hooks.onRotate && rnd() < shots) g.hooks.onRotate(g, g.cur); // como girar al llegar encima
          hardDrop(g);
        }
        if (g.cur === id) tick(g, DT);
      }
      tick(g, DT); frames++;
      if (!levelAt[g.level]) levelAt[g.level] = Math.round(g.time);
      if (frames > maxTime * 130) { errs.push('bucle'); break; }
      if (!Number.isFinite(g.score) || g.score < 0) { errs.push(`puntos ${g.score}`); break; }
    }
  } catch (e) { errs.push(e.stack.split('\n').slice(0, +(process.env.STACK || 3)).join(' | ')); }
  return { g, levelAt, errs };
}

if (process.argv[1].endsWith('curve.js')) {
  const id = process.argv[2];
  const maxTime = +(process.argv[3] || 600);
  const seeds = +(process.argv[4] || 3);
  const only = process.env.PROFILE ? process.env.PROFILE.split(',') : Object.keys(PROFILES);
  for (const p of only) for (let s = 1; s <= seeds; s++) {
    const { g, levelAt, errs } = playCurve(getMode(id), { ...PROFILES[p], seed: s * 7 + 3, maxTime });
    const stats = Object.fromEntries(Object.entries(g.stats).filter(([k]) => !/^(pieces|tspins|perfectClears|holds|b2bMax|b2bChain|undos|undoPoints|maxCombo)$/.test(k)));
    console.log(JSON.stringify({ id, p, s, t: Math.round(g.time), over: g.over, won: g.won, lv: g.level, pts: g.score, lin: g.lines, levelAt, stats, errs }));
  }
}
