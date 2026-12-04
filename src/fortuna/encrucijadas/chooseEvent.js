import { encrucijadaById } from '../config/encrucijadas.js';

/** Toma un camino de la encrucijada pendiente (o ninguno con i = -1). Devuelve { ok, msg }. */
export function chooseEvent(run, i) {
  const e = run.event && encrucijadaById(run.event.id);
  if (!e) return { ok: false };
  const o = e.opts[i];
  if (o && o.can && !o.can(run)) return { ok: false };
  const msg = o ? o.go(run) : 'Sigues de largo.';
  run.event = null;
  if (o) run.crossings = (run.crossings || 0) + 1;
  return { ok: true, msg, event: e.id, opt: i };
}
