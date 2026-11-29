import { createGame, spawn, tick } from '../../core/game/index.js';
import { makeReplayMode } from '../makeReplayMode.js';
import { boardToRows } from '../boardRows.js';

const STEP = 1 / 60, LEAD = 0.6, MAX_STEPS = 60 * 60 * 90;

/**
 * Recorta una grabación a sus últimos `secs` segundos. Reproduce en silencio (sin sonido ni
 * pantalla) hasta el punto de corte y arranca desde ahí con el tablero, puntos y nivel de ese
 * momento, así el clip no tiene que esperar a que pase toda la partida.
 */
export function trimReplay(replay, base, secs) {
  const ev = replay.events, end = ev.length ? ev[ev.length - 1][0] : 0;
  const k = ev.findIndex((e) => e[0] >= end - secs);
  if (k <= 0) return replay;
  const g = createGame(makeReplayMode(replay, base));
  spawn(g);
  for (let n = 0; n < MAX_STEPS && !g.over; n++) {
    if (g.custom.i >= k && !g.clearing && g.cur) break;
    tick(g, STEP);
  }
  if (g.over || g.custom.i < k) return replay;
  const t0 = g.time - LEAD;
  return {
    ...replay,
    start: boardToRows(g.board),
    events: ev.slice(k).map(([t, ...rest]) => [Math.round((t - t0) * 1000) / 1000, ...rest]),
    from: { score: g.score, lines: g.lines, level: g.level, combo: g.combo, b2b: g.b2b },
  };
}
