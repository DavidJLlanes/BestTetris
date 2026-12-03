/** Números de la partida de Fortuna: objetivos, piezas, monedas y precios. */
export const SALAS = 8; // salas para ganar; después se puede seguir sin fin
export const BASE_TARGETS = [600, 1500, 3500, 7500, 15000, 28000, 50000, 85000];
export const ROUND_FACTOR = [1, 1.5, 2]; // ronda 1, ronda 2 y guardián
export const ENDLESS_GROWTH = 1.7; // cada sala tras la 8 pide esto más
export const ROUND_PIECES = 24;
export const GRAVITY = 0.9; // segundos por fila
export const START_COINS = 4;
export const ROUND_REWARD = [3, 4, 5];
export const PIECES_PER_COIN = 3; // 1 moneda por cada 3 piezas sin usar
export const INTEREST_EVERY = 5; // 1 moneda por cada 5 que tengas
export const INTEREST_MAX = 5;
export const SLOTS = 5; // talismanes a la vez
export const PRICES = { prisma: 3, quitar: 3, duplicar: 3, mejorar: 4, reroll: 2 };
export const RARITY_PRICE = { 1: [4, 5], 2: [6, 8], 3: [10, 12] };
export const RARITY_ODDS = [[1, 0.7], [2, 0.25], [3, 0.05]];
export const STEP = 0.22; // segundos por paso de la cascada (si no hay canción que marque el ritmo)
export const MIN_DECK = 10; // la bolsa nunca baja de aquí
