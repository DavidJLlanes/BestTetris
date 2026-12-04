const NAMES = ['', '', '¡Doble!', '¡Triple!', '¡Cuádruple!', '¡Quíntuple!'];

/** Rótulo de una jugada: nombre según las líneas, «Combo ×n» y tablero limpio. */
export function clearTitle(r) {
  if (r.perfect) return { text: '¡Tablero limpio!', sub: `+${r.points}` };
  const name = r.n >= 6 ? '¡Increíble!' : NAMES[r.n];
  const combo = r.combo >= 2 ? `Combo ×${r.combo}` : '';
  return { text: name || combo || `+${r.points}`, sub: name || combo ? [combo && name ? combo : '', `+${r.points}`].filter(Boolean).join(' · ') : '' };
}
