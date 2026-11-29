import { BREAKER } from './config.js';

/** Velocidad de la bola según el nivel. */
export const ballSpeed = (g) => Math.min(BREAKER.maxSpeed, BREAKER.baseSpeed + BREAKER.speedPerLevel * (g.level - 1));
