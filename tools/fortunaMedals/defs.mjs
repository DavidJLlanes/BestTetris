/** Paletas de metal por categoría de trofeo y definiciones comunes (degradados, brillos). */
export const METAL = {
  bronze: ['#ffe2b0', '#e39a52', '#8c4a22', '#4a2214'],
  silver: ['#ffffff', '#cfd9f2', '#7f8db0', '#363f66'],
  gold: ['#fffbd0', '#ffd34f', '#c27a12', '#5a3108'],
  prism: ['#fff6ff', '#f2a8ff', '#9a5cff', '#3a1e7a'],
};

export function defs(tier) {
  const m = METAL[tier];
  return `<defs>
  <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${m[0]}"/><stop offset=".38" stop-color="${m[1]}"/><stop offset=".75" stop-color="${m[2]}"/><stop offset="1" stop-color="${m[3]}"/></linearGradient>
  <linearGradient id="metalV" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${m[0]}"/><stop offset=".45" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient>
  <radialGradient id="violet" cx=".45" cy=".35" r=".75"><stop stop-color="#f4d6ff"/><stop offset=".25" stop-color="#c77dff"/><stop offset=".65" stop-color="#7a2fd6"/><stop offset="1" stop-color="#2a0b5c"/></radialGradient>
  <radialGradient id="aura" cx=".5" cy=".5" r=".5"><stop stop-color="#c77dff" stop-opacity=".55"/><stop offset="1" stop-color="#c77dff" stop-opacity="0"/></radialGradient>
  <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8a7fb8"/><stop offset=".5" stop-color="#4b3f7d"/><stop offset="1" stop-color="#231a48"/></linearGradient>
  <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff4fb"/><stop offset="1" stop-color="#d9b8f0"/></linearGradient>
  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
  <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#0a0420" flood-opacity=".7"/></filter>
</defs>`;
}

/** Destello de cuatro puntas. */
export const spark = (x, y, r, fill = '#fff', o = 1) => `<path d="M${x} ${y - r}Q${x + r * .15} ${y - r * .15} ${x + r} ${y}Q${x + r * .15} ${y + r * .15} ${x} ${y + r}Q${x - r * .15} ${y + r * .15} ${x - r} ${y}Q${x - r * .15} ${y - r * .15} ${x} ${y - r}Z" fill="${fill}" opacity="${o}"/>`;

/** Gema tallada (rombo con facetas). */
export const gem = (x, y, s, fill = 'url(#violet)') => `<g filter="url(#glow)"><path d="M${x} ${y - s}L${x + s * .75} ${y}L${x} ${y + s}L${x - s * .75} ${y}Z" fill="${fill}" stroke="#fff" stroke-width=".8"/><path d="M${x} ${y - s}L${x} ${y + s}M${x - s * .75} ${y}H${x + s * .75}" stroke="#fff" stroke-opacity=".55" stroke-width=".6"/></g>`;

/** Marco común: aura violeta, el objeto y destellos (más cuanto mejor el trofeo). */
export function medal(tier, body) {
  const n = { bronze: 2, silver: 3, gold: 4, prism: 6 }[tier];
  const pts = [[22, 24], [104, 30], [100, 98], [26, 96], [64, 10], [112, 66]].slice(0, n);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">${defs(tier)}
  <circle cx="64" cy="64" r="58" fill="url(#aura)"/>
  <g filter="url(#shadow)">${body}</g>
  ${pts.map(([x, y], i) => spark(x, y, 3 + (i % 3), i % 2 ? '#ffe9a8' : '#f4d6ff', .9)).join('')}
</svg>`;
}
