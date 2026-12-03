import { custom } from './state.js';

/**
 * La canción que suena en un hueco: la original o, si el jugador subió una, la suya con el mismo
 * papel y lista. Las propias de «Especiales» no esperan a ningún logro.
 */
export function customTrack(t) {
  const c = custom.byId.get(t.id);
  if (!c) return t;
  return {
    id: t.id, list: t.list, role: t.role, solo: t.solo, custom: true, original: t,
    title: c.name, artist: 'Tu música', localUrl: c.url, size: c.size,
    start: c.start, end: c.end, gain: c.gain, bpm: c.bpm, beat: c.beat, duration: c.duration,
  };
}
