/**
 * Con las partidas de curve.js guardadas (un .jsonl por modo en una carpeta), dice cuántas partidas de
 * cada perfil consiguen cada trofeo Arcade. Uso: node tools/audit/trophyReach.js <carpeta>
 */
import fs from 'node:fs';

globalThis.localStorage ??= { getItem: () => null, setItem() {} };
const { default: catalog } = await import('../../src/achievements/catalog/arcade.js');
const dir = process.argv[2];
const rows = fs.readdirSync(dir).filter((f) => f.endsWith('.jsonl'))
  .flatMap((f) => fs.readFileSync(`${dir}/${f}`, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)));
for (const a of catalog) {
  if (a.id === 'arcade-master') continue;
  const mode = a.id.split('-')[0];
  const cells = ['novato', 'medio', 'experto'].map((p) => {
    const games = rows.filter((x) => x.p === p && x.id === mode);
    const got = games.filter((x) => a.test({ g: { mode: x.id, stats: x.stats, score: x.pts } }));
    return `${p} ${got.length}/${games.length}`;
  });
  console.log(a.tier.padEnd(7), a.id.padEnd(16), cells.join('  '));
}
