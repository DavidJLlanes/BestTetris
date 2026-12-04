/** Parte de las piezas que debe sobrar para la 2.ª y la 3.ª estrella. */
export const STAR_LEFT = [0.15, 0.35];

/** Estrellas de un nivel ganado (1 a 3), según las piezas que sobran. */
export function starsFor(game) {
  if (!game.won) return 0;
  const left = game.budget ? game.piecesLeft / game.budget : 1;
  return 1 + (left >= STAR_LEFT[0]) + (left >= STAR_LEFT[1]);
}
