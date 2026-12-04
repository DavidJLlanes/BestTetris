import { TRAY_SLOTS } from '../config/board.js';

const PAD = 12;
const TRAY_CELLS = 3.3;  // alto de la bandeja en casillas del tablero (vertical)
const SLOT_FIT = 5.4;    // casillas que caben a lo ancho de un hueco de la bandeja
const FRAME = 0.35;      // marco del tablero, en casillas por lado (lo pinta boardBase)

/**
 * Dónde va cada cosa en el lienzo (en píxeles CSS): tablero, huecos de la bandeja y marcador.
 * En vertical: marcador arriba, tablero lo más grande posible, bandeja debajo y la barra de
 * potenciadores al fondo. En horizontal: marcador y potenciadores a la izquierda, tablero en el
 * centro y bandeja a la derecha.
 */
export function computeLayout(w, h, size) {
  const wide = w > h * 1.15;
  if (!wide) {
    const barH = Math.round(Math.min(64, Math.max(46, h * 0.062))), H = h; // barra de potenciadores abajo, al alcance del pulgar
    h = H - barH - PAD;
    let hudH = Math.round(Math.min(84, Math.max(56, h * 0.085)));
    const k = 1 + (FRAME * 2) / size; // el tablero con su marco
    const side = Math.floor(Math.min((w - PAD * 2) / k, (h - hudH - PAD * 3) / (k + TRAY_CELLS / size), 880));
    const cell = side / size, fr = cell * FRAME;
    // si sobra alto (tablet en vertical), se reparte entre marcador y bandeja en vez de dejar un hueco abajo
    const spare = h - (hudH + PAD * 3 + side + fr * 2 + side * 0.5);
    if (spare > 0) hudH += Math.round(spare * 0.4);
    const bx = Math.round((w - side) / 2), by = Math.round(hudH + PAD + fr);
    const ty = by + side + fr + PAD, th = h - ty - PAD;
    const tw = Math.min(w - PAD * 2, side * 1.08), sw = tw / TRAY_SLOTS, tx = (w - tw) / 2;
    const slots = Array.from({ length: TRAY_SLOTS }, (_, i) => ({ x: tx + i * sw, y: ty, w: sw, h: th }));
    const bar = { x: tx, y: h, w: tw, h: barH };
    return { wide, w, h: H, size, cell, board: { x: bx, y: by, s: side }, slots, bar, hud: { x: bx, y: 0, w: side, h: hudH }, trayCell: Math.min(sw / SLOT_FIT, th / 4.4, cell * 0.66) };
  }
  const side = Math.floor(Math.min((h - PAD * 2) / (1 + (FRAME * 2) / size), w * 0.56));
  const cell = side / size;
  const colW = Math.min(360, Math.floor((w - side * (1 + (FRAME * 2) / size)) / 2 - PAD * 2));
  const total = side * (1 + (FRAME * 2) / size) + colW * 2 + PAD * 4;
  const x0 = Math.round((w - total) / 2);
  const fr = (side / size) * FRAME;
  const bx = Math.round(x0 + colW + PAD * 2 + (side / size) * FRAME), by = Math.round((h - side) / 2);
  const sx = bx + side + fr + PAD * 2, sh = side / TRAY_SLOTS;
  const slots = Array.from({ length: TRAY_SLOTS }, (_, i) => ({ x: sx, y: by + i * sh, w: colW, h: sh }));
  return { wide, w, h, size, cell, board: { x: bx, y: by, s: side }, slots, hud: { x: x0, y: by, w: colW, h: side }, trayCell: Math.min(colW / SLOT_FIT, sh / 4.6, cell * 0.7) };
}
