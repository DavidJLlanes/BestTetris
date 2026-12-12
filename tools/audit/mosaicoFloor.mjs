/**
 * Suelo de piezas de Mosaico para jugadores de verdad. El calibrado (mosaicoCurve.mjs) usa un bot que
 * casi nunca se equivoca y elige las piezas con las partidas que ese bot gana, así que algunos niveles
 * (sobre todo los de gemas, con las gemas justas) quedaban muy cortos para una persona: el nivel 6,
 * el primero de gemas, se ganaba con 17 piezas solo jugando casi perfecto.
 * Este paso juega cada nivel con un bot «humano» (el de objetivos, pero una de cada cuatro piezas la
 * pone en un sitio cualquiera) y sube las piezas del nivel hasta que ese jugador gane al menos con
 * la probabilidad floorRate(n). Nunca baja piezas. Avisa de los niveles que ni con piezas de sobra
 * se ganan a ese ritmo (se atascan por falta de sitio): ahí las piezas cubren al menos esa parte de
 * sus victorias.
 *   node tools/audit/mosaicoFloor.mjs [intentos=60] [--write] [--from=1] [--to=300]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { buildLevel } from '../../src/mosaico/levels/buildLevel.js';
import { LEVEL_TUNING } from '../../src/mosaico/config/levelTuning.js';
import { createGame } from '../../src/mosaico/core/game/createGame.js';
import { playPiece } from '../../src/mosaico/core/game/playPiece.js';
import { floorRate } from '../../src/mosaico/levels/targetRate.js';
import { humanMove } from './mosaicoHumanBot.js';

const args = process.argv.slice(2);
const T = +(args.find((a) => /^\d+$/.test(a)) || 60);
const opt = (k, d) => { const a = args.find((x) => x.startsWith(`--${k}=`)); return a ? +a.split('=')[1] : d; };
const from = opt('from', 1), to = opt('to', 300), write = args.includes('--write');
const CAP = 400;

/** Piezas que necesitó el jugador «humano» para ganar (Infinity si se atascó o estalló una bomba). */
function trial(L, t) {
  const g = createGame({ ...L, seed: L.seed + t * 7777, pieces: CAP });
  let s = (t * 977 + L.n) >>> 0;
  const rng = () => ((s = (s * 16807 + 1) % 2147483647) / 2147483647);
  while (!g.over) { const m = humanMove(g, rng); if (!m) break; playPiece(g, m.slot, m.x, m.y); }
  return g.won ? CAP - g.piecesLeft : Infinity;
}

const tuning = LEVEL_TUNING.map((r) => r.slice());
let changed = 0;
for (let n = from; n <= to; n++) {
  const L = buildLevel(n), want = floorRate(n);
  const need = Array.from({ length: T }, (_, t) => trial(L, t)).sort((a, b) => a - b);
  const wins = need.filter(Number.isFinite);
  let q = need[Math.ceil(want * T) - 1];
  const winNow = need.filter((v) => v <= L.pieces).length / T;
  if (!Number.isFinite(q)) { // se atasca por sitio, no por piezas: que las piezas no le quiten además las victorias que sí logra
    console.log(`${String(n).padStart(3)} aviso: el jugador humano gana ${Math.round((wins.length / T) * 100)} % aun con piezas de sobra (suelo ${Math.round(want * 100)} %); se puede, con cuidado o con potenciadores`);
    if (!wins.length) continue;
    q = wins[Math.ceil(want * wins.length) - 1];
  }
  if (q > L.pieces) {
    tuning[n - 1][0] = q; changed++;
    const winNew = need.filter((v) => v <= q).length / T;
    console.log(`${String(n).padStart(3)} ${L.goals.map((g) => `${g.kind}${g.need}`).join('+').padEnd(16)} piezas ${String(L.pieces).padStart(3)} → ${String(q).padStart(3)}  humano ${String(Math.round(winNow * 100)).padStart(3)} % → ${Math.round(winNew * 100)} % (suelo ${Math.round(want * 100)} %)`);
  }
}
console.log(`${changed} niveles con más piezas.`);
if (write) {
  const file = new URL('../../src/mosaico/config/levelTuning.js', import.meta.url);
  const src = readFileSync(file, 'utf8');
  const head = src.slice(0, src.indexOf('export const LEVEL_TUNING'));
  const note = head.includes('mosaicoFloor') ? head : head.replace(' Generado; no editar a mano.', ' Después, tools/audit/mosaicoFloor.mjs sube las piezas\n * de los niveles que un jugador humano (que se equivoca a veces) no ganaría ni con floorRate(n). Generado; no editar a mano.');
  writeFileSync(file, `${note}export const LEVEL_TUNING = [\n${tuning.map((v, i) => `  [${v[0]}, ${v[1]}, ${v[2]}],${(i + 1) % 25 === 0 ? ` // barrio ${(i + 1) / 25}` : ''}`).join('\n')}\n];\n`);
  console.log('Escrito', file.pathname);
}
