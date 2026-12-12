import { canPlace } from '../../src/mosaico/core/board/canPlace.js';
import { goalBotMove } from './mosaicoGoalBot.js';

export const HUMAN_SLIP = 0.25; // parte de las piezas que una persona coloca sin pensar mucho

/** Jugada al azar entre las que caben (un despiste). */
function anyMove(game, rng) {
  const out = [];
  game.tray.forEach((p, slot) => {
    if (!p) return;
    for (let y = 0; y <= game.size - p.h; y++) for (let x = 0; x <= game.size - p.w; x++) if (canPlace(game.grid, game.size, p, x, y)) out.push({ slot, x, y });
  });
  return out.length ? out[Math.floor(rng() * out.length)] : null;
}

/**
 * Jugador «humano» para auditar Mosaico: juega como el bot de objetivos pero una de cada cuatro
 * piezas la pone en cualquier sitio donde quepa. rng: azar con semilla, para repetir la prueba.
 */
export function humanMove(game, rng) {
  return (rng() < HUMAN_SLIP && anyMove(game, rng)) || goalBotMove(game);
}
