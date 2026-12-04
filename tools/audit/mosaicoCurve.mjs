/**
 * Simulador de la curva de Mosaico. Juega cada nivel muchas veces con el bot de objetivos y piezas
 * sin límite:
 *  1. ajusta el tamaño del objetivo para que el nivel dure unas levelLength(n) piezas y busca la
 *     menor ayuda (levels/applyEase) con la que el bot no se atasca más de stuckRate(n);
 *  2. con las partidas que gana, fija las piezas para que gane con la probabilidad targetRate(n)
 *     (un 7 % por debajo: una persona juega mejor que el bot).
 * Escribe src/mosaico/config/levelTuning.js con --write.
 *   node tools/audit/mosaicoCurve.mjs [intentos=40] [--write] [--from=1] [--to=300]
 */
import { writeFileSync } from 'node:fs';
import { makeLevel } from '../../src/mosaico/levels/makeLevel.js';
import { createGame } from '../../src/mosaico/core/game/createGame.js';
import { playPiece } from '../../src/mosaico/core/game/playPiece.js';
import { goalBotMove } from './mosaicoGoalBot.js';
import { targetRate, stuckRate, levelLength } from '../../src/mosaico/levels/targetRate.js';

const args = process.argv.slice(2);
const T = +(args.find((a) => /^\d+$/.test(a)) || 40);
const opt = (k, d) => { const a = args.find((x) => x.startsWith(`--${k}=`)); return a ? +a.split('=')[1] : d; };
const from = opt('from', 1), to = opt('to', 300), write = args.includes('--write');
const CAP = 400, MAX_EASE = 5;

/** Piezas que necesitó el bot para ganar (Infinity si se atascó o estalló una bomba). */
function trial(L, seed) {
  const g = createGame({ ...L, seed, pieces: CAP });
  while (!g.over) { const m = goalBotMove(g); if (!m) break; playPiece(g, m.slot, m.x, m.y); }
  return g.won ? CAP - g.piecesLeft : Infinity;
}

const out = [], rows = [];
for (let n = from; n <= to; n++) {
  let ease = 0, scale = 1, L, need, fail, wins;
  const M = levelLength(n);
  for (let it = 0; it < 10; it++) {
    L = makeLevel(n, ease, scale);
    need = Array.from({ length: T }, (_, t) => trial(L, L.seed + t * 7919)).sort((a, b) => a - b);
    wins = need.filter(Number.isFinite); fail = 1 - wins.length / T;
    const med = wins[wins.length >> 1];
    const off = wins.length >= T / 5 ? M / med : 0.6;          // sin apenas victorias: objetivo más corto
    const canScale = (off < 1 && scale > 0.3) || (off > 1 && scale < 2.5);
    if (fail > stuckRate(n) && ease < MAX_EASE) ease++;
    else if ((off < 0.85 || off > 1.18) && canScale) scale = Math.round(Math.max(0.3, Math.min(2.5, scale * Math.max(0.6, Math.min(1.6, off)))) * 100) / 100;
    else break;
  }
  const rate = targetRate(n);
  const med = wins[wins.length >> 1], q = wins[Math.max(0, Math.min(wins.length - 1, Math.floor((rate - 0.07) * wins.length)))];
  const pieces = wins.length ? Math.min(Math.ceil(q * 1.04) + 1, Math.ceil(med * 1.7)) : L.pieces;
  out[n - 1] = [pieces, ease, scale];
  rows.push({ n, type: L.goals.map((g) => `${g.kind}${g.need}`).join('+'), old: L.pieces, pieces, ease, scale, len: Math.round(M), median: med, fail: Math.round(fail * 100), target: Math.round(rate * 100) });
}
for (const r of rows) console.log(`${String(r.n).padStart(3)} ${r.type.padEnd(16)} piezas ${String(r.old).padStart(3)} → ${String(r.pieces).padStart(3)}  ayuda ${r.ease} escala ${r.scale.toFixed(2)}  mediana ${String(r.median).padStart(3)}/${r.len}  atasco ${String(r.fail).padStart(3)} %  objetivo ${r.target} %`);
if (write) {
  const file = new URL('../../src/mosaico/config/levelTuning.js', import.meta.url);
  const body = `/**\n * Piezas, ayuda (0 a 5) y escala del objetivo de cada nivel, calibradas con tools/audit/mosaicoCurve.mjs: la menor\n * ayuda con la que el bot no se atasca más de stuckRate(n) y las piezas con las que gana con la\n * probabilidad de targetRate(n). Generado; no editar a mano.\n */\nexport const LEVEL_TUNING = [\n${out.map((v, i) => `  [${v[0]}, ${v[1]}, ${v[2]}],${(i + 1) % 25 === 0 ? ` // barrio ${(i + 1) / 25}` : ''}`).join('\n')}\n];\n`;
  writeFileSync(file, body);
  console.log('Escrito', file.pathname);
}
