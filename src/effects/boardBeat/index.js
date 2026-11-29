import { app } from '../../app/state.js';
import { musicPulse } from '../../audio/index.js';
import { decor } from '../../decor/state.js';

let el = null, lastLevel = -1, lastOp = -1;

/** Tono del borde según el nivel: recorre el círculo cromático poco a poco (violeta → cian → verde → oro → rosa). */
const hueFor = level => (265 + (level - 1) * 37) % 360;

/**
 * Luz del borde del tablero que late con la música y cambia de color con el nivel.
 * Solo toca la opacidad (barata, la mueve el compositor) y el tono cuando cambia el nivel.
 * Se apaga con «Reducir efectos», calidad baja, modo concentración o sin partida.
 */
export function updateBoardBeat(g) {
  if (!el) el = document.getElementById('board-beat');
  if (!el) return;
  const s = app.settings;
  const off = !g || g.over || s.calm || s.focus || decor.quality === 'low' || !s.decor.live;
  const level = g ? g.level : 1;
  if (level !== lastLevel) { lastLevel = level; el.style.setProperty('--beat-h', hueFor(level)); }
  const op = off ? 0 : Math.round(Math.min(1, 0.18 + musicPulse() * 0.5) * 20) / 20;
  if (op !== lastOp) { lastOp = op; el.style.opacity = op; }
}
