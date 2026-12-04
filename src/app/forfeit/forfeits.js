/** ¿Perder la partida es el precio de dejarla a medias? (las rondas de Fortuna, salvo el tutorial). */
export const forfeits = (g) => !!g && !g.over && !!g.hooks.forfeit;
