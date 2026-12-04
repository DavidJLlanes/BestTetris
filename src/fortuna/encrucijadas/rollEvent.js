import { ENCRUCIJADAS } from '../config/encrucijadas.js';
import { runPick } from '../run/runRandom.js';

/** La encrucijada que sale tras vencer a un guardián: no repite las ya vistas en la partida mientras queden. */
export function rollEvent(run) {
  const seen = run.seenEvents || [];
  const pool = ENCRUCIJADAS.filter((e) => !seen.includes(e.id));
  const e = runPick(run, pool.length ? pool : ENCRUCIJADAS);
  run.seenEvents = [...seen, e.id];
  run.event = { id: e.id };
}
