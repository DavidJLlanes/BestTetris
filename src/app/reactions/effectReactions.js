import { on } from '../bus.js';
import { app } from '../state.js';
import { HIDDEN } from '../../config/board.js';
import { COLORS } from '../../config/colors.js';
import { pieceCells } from '../../core/pieces/pieceCells.js';
import { fx } from '../../effects/state.js';
import { spawnParticles } from '../../effects/spawnParticles.js';
import { floatText } from '../../effects/floatText.js';
import { impact } from '../../effects/impact.js';
import { LOCK_FLASH_TIME } from '../../render/layers/drawLockFlash.js';
import { slowMotion } from '../../effects/slowMotion.js';
import { hitStop } from '../../effects/hitStop.js';

const shakeOn = () => app.settings.shake;
const slow = (d, s, z) => { if (app.settings.slowmo) slowMotion(d, s, z); };
const stop = (secs) => { if (app.settings.slowmo && !app.settings.calm) hitStop(secs); };

/** Efectos visuales de cada suceso: estelas, chispas, rebotes y rótulos. */
export function effectReactions() {
  on('hardDrop', ({ piece, from, distance }) => {
    const color = COLORS[piece.type][0];
    const cols = new Map();
    for (const [x, y] of pieceCells(piece)) cols.set(x, Math.min(cols.get(x) ?? 99, y));
    for (const [x, top] of cols) {
      if (distance > 0) fx.trails.push({ x, y0: from - HIDDEN + (top - piece.y), y1: top - HIDDEN + 1, color, t: 0, life: 0.28 });
      spawnParticles(x + 0.5, top - HIDDEN + 1, color, 2, { speed: 3, life: 0.35, size: 2 });
    }
    impact(Math.min(9, 2 + distance * 0.35), shakeOn());
  });
  on('lock', ({ cells, hard, type }) => {
    fx.lockFlash = { cells, t: LOCK_FLASH_TIME };
    const n = cells.length || 1, cx = cells.reduce((a, c) => a + c[0], 0) / n + 0.5, cy = cells.reduce((a, c) => a + c[1], 0) / n + 0.5;
    fx.lockLight = { x: cx, y: cy - HIDDEN, color: COLORS[type][0], t: 0.45, life: 0.45 };
    if (!hard) impact(1.2, shakeOn());
  });
  on('clear', ({ rows, types }) => {
    rows.forEach((y, i) => types[i].forEach((t, x) => spawnParticles(x + 0.5, y - HIDDEN + 0.5, COLORS[t][0], 3, { speed: 6 + rows.length * 2 })));
    if (rows.length >= 4) { stop(0.075); impact(10, shakeOn()); slow(0.55, 0.3, 0.05); }
  });
  on('rowsRemoved', ({ drops }) => { fx.rowOffsets = drops.slice(); });
  on('score', ({ label, points, tspin, lines }) => {
    if (tspin && lines) stop(0.055);
    if (!label) return;
    const color = tspin ? COLORS.T[0] : lines >= 4 ? COLORS.I[0] : '#ffffff';
    floatText(label, points ? `+${points}` : '', color, lines >= 4 ? 1.3 : 1);
    // el combo ya lo enseña el medidor de racha sobre el tablero (ui/combo)
  });
  on('levelUp', ({ level }) => { floatText(`NIVEL ${level}`, '', '#5cff9d', 1.1, -1.4); fx.levelFlash = 1; });
  on('perfectClear', ({ bonus }) => { floatText('¡LIMPIEZA TOTAL!', `+${bonus}`, '#ffd34f', 1.3, -0.8); stop(0.09); slow(0.7, 0.3, 0.06); });
  on('finish', ({ win }) => { fx.overT = 0; if (!win) slow(1.1, 0.2, 0.07); });
  on('boardReset', ({ cells }) => {
    cells.forEach(({ x, y, type }) => { if (Math.random() < 0.5) spawnParticles(x + 0.5, y - HIDDEN + 0.5, COLORS[type][0], 1, { speed: 5 }); });
    floatText('RESPIRA', 'el tablero se renueva', '#46e6ff', 1);
  });
  on('garbage', () => impact(-3, shakeOn()));
}
