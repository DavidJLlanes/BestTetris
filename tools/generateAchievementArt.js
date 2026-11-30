import { createHash } from 'node:crypto';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ACHIEVEMENTS } from '../src/achievements/registry.js';

// Rebuilds the editable vector sources for the regular trophies. Export each
// SVG to a 128x128 transparent WebP after running this script. Prism trophies
// listed below are individually illustrated and are not regenerated here.
// The most demanding trophies have individually illustrated artwork.
const ILLUSTRATED = new Set([
  'lines-10000', 'pc-3', 'score-1m', 'level-20', 'sprint-60', 'master',
  'puzzle-all', 'time-10h', 'lvl-40', 'streak-30', 'j-boss-7', 'j-boss-8',
  'j-map-56', 'j-stars-max', 'j-hidden-8', 'arcade-master',
]);
const ROOT = new URL('../assets/achievement-vectors/', import.meta.url).pathname;
const COLORS = {
  bronze: ['#fff0b5', '#f7b45c', '#9f4c27', '#512537', '#fce0a6'],
  silver: ['#ffffff', '#d8e5fa', '#788cab', '#303a68', '#a8eaff'],
  gold: ['#fffecb', '#ffd44c', '#ad6a15', '#59265b', '#fff19a'],
  prism: ['#fff9ff', '#ef97ff', '#8454c6', '#2b1e64', '#9df3ff'],
};
const CATEGORY = {
  lines: '#52d5f3', technique: '#fa84d9', scoring: '#ffd66e',
  modes: '#80d9a3', puzzles: '#8fb2ff', lifetime: '#efac6b',
  progress: '#a2e776', journey: '#a793ff', arcade: '#ff819b', secrets: '#e7e1b3',
};

const n = (id) => createHash('sha256').update(id).digest();
const star = (x, y, r, fill, opacity = 1) => `<path d="M${x} ${y-r} Q${x+r*.18} ${y-r*.18} ${x+r} ${y} Q${x+r*.18} ${y+r*.18} ${x} ${y+r} Q${x-r*.18} ${y+r*.18} ${x-r} ${y} Q${x-r*.18} ${y-r*.18} ${x} ${y-r}" fill="${fill}" opacity="${opacity}"/>`;
const gem = (x, y, s, fill) => `<path d="M ${x} ${y-s} L ${x+s*.7} ${y} L ${x} ${y+s} L ${x-s*.7} ${y} Z" fill="${fill}" stroke="#fff" stroke-width=".6"/><path d="M ${x} ${y-s} L ${x} ${y+s} M ${x-s*.7} ${y} H ${x+s*.7}" stroke="#fff" opacity=".6" stroke-width=".5"/>`;

function iconSvg(a, index) {
  const h = n(a.id), c = COLORS[a.tier], accent = CATEGORY[a.category];
  const rank = ['bronze', 'silver', 'gold', 'prism'].indexOf(a.tier);
  const filigree = Array.from({ length: rank + 2 }, (_, i) => {
    const angle = (i + .5) * Math.PI * 2 / (rank + 2) + h[i] / 50;
    const x = 64 + Math.cos(angle) * (rank >= 2 ? 38 : 36);
    const y = 56 + Math.sin(angle) * (rank >= 2 ? 38 : 36);
    return gem(x.toFixed(1), y.toFixed(1), rank >= 2 ? 3.2 : 2.3, i % 2 ? accent : c[4]);
  }).join('');
  const satellites = Array.from({ length: rank + 2 }, (_, i) => {
    const x = 24 + (h[i + 5] % 81), y = 18 + (h[i + 10] % 77);
    return star(x, y, (rank >= 2 ? 2.6 : 1.5) + h[i + 15] % 2, c[0], .55 + h[i + 18] / 600);
  }).join('');
  // Each central constellation is generated from the achievement ID. It makes
  // even achievements sharing a category and symbol visibly different.
  const points = Array.from({ length: 5 }, (_, i) => {
    const a = i * Math.PI * 2 / 5 + h[21] / 255;
    const r = 10 + h[22 + i] % 10;
    return [64 + Math.cos(a) * r, 55 + Math.sin(a) * r];
  });
  const constellation = `<path d="${points.map(([x,y],i)=>`${i?'L':'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')}Z" fill="none" stroke="${accent}" stroke-width="1.5" opacity=".55"/>${points.map(([x,y],i)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i===0?2.2:1.3}" fill="${c[0]}"/>`).join('')}`;
  const badge = a.id.replace(/^j-/, '').split('-').map(x => x.match(/^\d/) ? x.slice(0, 2) : x.slice(0, 1).toUpperCase()).join('').slice(0, 4);
  const serial = (index + 1).toString(36).toUpperCase().padStart(2, '0');
  const emblem = a.icon && a.icon.length < 4 ? a.icon : '✦';
  const leaves = [0, 1].map(side => `<g transform="translate(${side ? 128 : 0} 0) scale(${side ? -1 : 1} 1)">
    ${Array.from({ length: rank >= 2 ? 6 : 5 }, (_, i) => `<path d="M${32-i*1.5} ${91-i*9} Q${11-i*1.2} ${75-i*8} ${25-i*.5} ${69-i*9} Q${39-i} ${76-i*8} ${32-i*1.5} ${91-i*9}Z" fill="url(#metal)" stroke="${c[2]}" stroke-width="1"/>`).join('')}
    <path d="M39 91 Q21 70 27 27" fill="none" stroke="${c[1]}" stroke-width="2.2"/>
  </g>`).join('');
  const rays = rank >= 2 ? Array.from({length:rank===3?12:8},(_,i)=>`<path d="M64 56 L${(64+Math.cos(i*2*Math.PI/(rank===3?12:8))*53).toFixed(1)} ${(56+Math.sin(i*2*Math.PI/(rank===3?12:8))*53).toFixed(1)}" stroke="${c[4]}" stroke-width="${rank===3?1.5:1}" opacity=".38"/>`).join('') : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="metal" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${c[0]}"/><stop offset=".35" stop-color="${c[1]}"/><stop offset=".7" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[0]}"/></linearGradient>
    <radialGradient id="glass"><stop stop-color="${accent}" stop-opacity=".9"/><stop offset=".3" stop-color="${c[3]}"/><stop offset="1" stop-color="#090b2c"/></radialGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
  </defs>
  <circle cx="64" cy="55" r="46" fill="${accent}" opacity=".25" filter="url(#glow)"/>
  ${rays}${satellites}${leaves}
  <path d="M64 11 C79 18 94 22 101 35 Q107 56 99 78 Q87 96 64 102 Q41 96 29 78 Q21 56 27 35 C34 22 49 18 64 11Z" fill="url(#metal)" stroke="${c[0]}" stroke-width="2.2"/>
  <path d="M64 17 C77 24 89 27 95 38 Q99 56 93 75 Q82 90 64 96 Q46 90 35 75 Q29 56 33 38 C39 27 51 24 64 17Z" fill="url(#glass)" stroke="${c[4]}" stroke-width="1.4"/>
  <path d="M37 38 Q63 18 91 37" fill="none" stroke="#fff" opacity=".5" stroke-width="1.6"/>
  ${constellation}${filigree}
  <circle cx="64" cy="55" r="19" fill="#101539" opacity=".8" stroke="${accent}" stroke-width="1.3"/>
  <text x="64" y="53" text-anchor="middle" font-size="17" font-weight="900" font-family="DejaVu Sans, sans-serif" fill="${c[0]}" stroke="${c[3]}" stroke-width=".5">${emblem.replaceAll('&','&amp;').replaceAll('<','&lt;')}</text>
  <text x="64" y="67" text-anchor="middle" font-size="12" font-weight="bold" letter-spacing="1" font-family="DejaVu Sans, sans-serif" fill="${accent}">${serial}</text>
  ${rank >= 2 ? `${gem(64, 19, 4.5, c[4])}${star(64, 7, 4.5, c[0])}` : ''}
  <path d="M51 99 L77 99 L80 109 L48 109Z" fill="url(#metal)" stroke="${c[2]}" stroke-width="1"/>
  <path d="M40 108 L88 108 L94 120 L34 120Z" fill="url(#metal)" stroke="${c[0]}" stroke-width="1.5"/>
  <path d="M39 116 L89 116" stroke="${c[0]}" stroke-width="1" opacity=".8"/>
  <text x="64" y="114.8" text-anchor="middle" font-size="6.2" letter-spacing="1" font-weight="bold" font-family="DejaVu Sans, sans-serif" fill="${c[3]}">${badge}</text>
  </svg>`.replace(/[ \t]+$/gm, '');
}

mkdirSync(ROOT, { recursive: true });
for (const [index, a] of ACHIEVEMENTS.entries()) {
  if (ILLUSTRATED.has(a.id)) continue;
  writeFileSync(join(ROOT, `${a.id}.svg`), iconSvg(a, index));
}
console.log(`Generated ${ACHIEVEMENTS.length - ILLUSTRATED.size} unique trophy vectors`);
