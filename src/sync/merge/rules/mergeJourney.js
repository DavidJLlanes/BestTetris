import { deepMax } from './deepMax.js';

/**
 * Viaje: estrellas, marcas, partidas, polvo ganado y gastado, poderes comprados y usados se
 * quedan con el mayor de cada lado (nunca se pierde una estrella). El combustible, el modo calma
 * la última constelación visitada y el viaje por celebrar son de cada dispositivo. El mejor tiempo
 * de cada constelación es el menor de los dos (0 = aún sin tiempo).
 */
export function mergeJourney(a, b) {
  if (!a || !b) return a || b;
  const out = deepMax(a, b);
  for (const [id, e] of Object.entries(out.levels || {})) {
    const ta = ((a.levels || {})[id] || {}).time || 0, tb = ((b.levels || {})[id] || {}).time || 0;
    if (ta && tb) out.levels[id] = { ...e, time: Math.min(ta, tb) };
  }
  out.fuel = a.fuel ?? b.fuel ?? null;
  out.calm = a.calm ?? b.calm ?? false;
  out.at = a.at ?? b.at ?? null;
  out.lastFlight = a.lastFlight ?? null;
  out.pending = a.pending ?? null; // el viaje por celebrar es de este dispositivo
  return out;
}
