/**
 * Curva de dificultad de Fortuna: partidas automáticas con cada riesgo y su sala media.
 * Uso: node tools/audit/fortunaCurve.mjs [riesgo] [partidas] [bolsa]  (tarda unos minutos por riesgo)
 */
import { playRun } from './fortunaSim.js';

const risk = +process.argv[2] || 1, n = +process.argv[3] || 12, bolsa = process.argv[4] || 'clasica';
const salas = []; let wins = 0, contracts = 0;
for (let s = 1; s <= n; s++) { const x = playRun(s * 101, risk, bolsa); salas.push(x.sala); if (x.won) wins++; contracts += x.run.stats.contracts || 0; }
console.log(`riesgo ${risk} · ${bolsa} · salas ${salas.join(' ')} · media ${(salas.reduce((a, b) => a + b) / n).toFixed(2)} · ganadas ${wins} · contratos ${contracts}`);
