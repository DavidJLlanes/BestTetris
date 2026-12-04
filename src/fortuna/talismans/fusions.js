/**
 * Fusiones: dos talismanes concretos se funden en la tienda en uno solo que hace lo de los dos y
 * además ×1,5. No salen en la tienda ni en los sobres (rareza 4); se descubren al fundirlos.
 */
export const RECIPES = [
  { id: 'diamante', a: 'rubi', b: 'zafiro', name: 'Diamante', icon: 'gem', color: '#e8f4ff' },
  { id: 'siameses', a: 'gemelos', b: 'pareja', name: 'Siameses', icon: 'twins', color: '#5cff9d' },
  { id: 'catedral', a: 'trebol', b: 'torre', name: 'Catedral', icon: 'tower', color: '#9fe8ff' },
  { id: 'cofre', a: 'hucha', b: 'alcancia', name: 'Cofre del tesoro', icon: 'safe', color: '#ffd34f' },
  { id: 'equilibrio', a: 'martillo', b: 'pluma', name: 'Equilibrio', icon: 'feather', color: '#f2d6ff' },
  { id: 'estallido', a: 'cohete', b: 'primero', name: 'Estallido', icon: 'comet', color: '#ff7a5c' },
  { id: 'imperio', a: 'corona', b: 'cuarzo', name: 'Imperio', icon: 'crown', color: '#ffb13d' },
  { id: 'compostador', a: 'papelera', b: 'reciclaje', name: 'Compostador', icon: 'rubble', color: '#8bd17c' },
  { id: 'obelisco', a: 'tetra', b: 'columna', name: 'Obelisco', icon: 'column', color: '#46e6ff' },
  { id: 'vapor', a: 'brasa', b: 'hielo', name: 'Vapor', icon: 'breath', color: '#ff9de0' },
];

export const FUSION_X = 1.5;

/** Suma dos efectos ({ pts, mult, x, coins }) y el × de la fusión. */
function merge(list) {
  const out = { pts: 0, mult: 0, x: FUSION_X, coins: 0 };
  for (const e of list) if (e) { out.pts += e.pts || 0; out.mult += e.mult || 0; out.x *= e.x || 1; out.coins += e.coins || 0; }
  return out;
}

/** Los talismanes fundidos a partir de la lista de talismanes normales. */
export function makeFusions(base) {
  const by = (id) => base.find((t) => t.id === id);
  return RECIPES.map((r) => {
    const A = by(r.a), B = by(r.b);
    return {
      id: r.id, rarity: 4, name: r.name, icon: r.icon, color: r.color, fusion: [r.a, r.b],
      desc: `${A.name} y ${B.name} a la vez, y además ×1,5`,
      apply: (c, t) => merge([A.apply && A.apply(c, t), B.apply && B.apply(c, t)]),
      ...(A.onRoundWon || B.onRoundWon ? { onRoundWon: (t, run) => { if (A.onRoundWon) A.onRoundWon(t, run); if (B.onRoundWon) B.onRoundWon(t, run); } } : {}),
    };
  });
}
