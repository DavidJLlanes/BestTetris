const ARRAYS = ['used', 'beaten', 'challenges', 'eventsSeen', 'fused', 'contractKinds'];
const num = (v) => (Number.isFinite(v) ? v : 0);

/** Marcas de Fortuna con la forma que esperan las pantallas: listas de textos y un historial con números. */
export function cleanMeta(m) {
  const meta = m && typeof m === 'object' ? { ...m } : {};
  for (const k of ARRAYS) meta[k] = Array.isArray(meta[k]) ? meta[k].filter((x) => typeof x === 'string') : [];
  meta.history = (Array.isArray(meta.history) ? meta.history : []).filter((e) => e && typeof e === 'object').map((e) => ({
    ...e, at: num(e.at), end: num(e.end), sala: num(e.sala), risk: num(e.risk), bestPlay: num(e.bestPlay),
    bestName: typeof e.bestName === 'string' ? e.bestName : '', tal: Array.isArray(e.tal) ? e.tal.filter((x) => typeof x === 'string') : [],
  }));
  return meta;
}
