import { linesDelta } from '../shared/linesDelta.js';
import { payOwedRows } from '../shared/raiseWith.js';
import { stepTime } from './config.js';
import { growByLines } from './growByLines.js';
import { newSnake } from './newSnake.js';
import { stepSnake } from './stepSnake.js';
import { shiftSnake } from './shiftSnake.js';
import { expireAstros } from './expireAstros.js';

/** Un paso de Serpiente estelar: crece con las líneas, los astros olvidados caen como roca, avanza y renace tras chocar. */
export function tickSnake(g, dt) {
  const c = g.custom;
  const lines = linesDelta(g);
  if (lines > 0) growByLines(g, lines);
  if (c.wreck && (c.wreck.t += dt) > 1.2) c.wreck = null;
  for (const a of c.astros) a.age += dt;
  if (g.clearing) return; // mientras se van las filas, todo espera
  payOwedRows(g, (dy) => shiftSnake(g, (y) => y + dy));
  if (g.over) return;
  expireAstros(g);
  if (g.over) return;
  if (!c.snake) {
    c.wait -= dt;
    if (c.wait <= 0 && (c.snake = newSnake(g))) g.emit('snakeSpawn', { x: c.snake.body[0][0], y: c.snake.body[0][1] });
    return;
  }
  const s = c.snake;
  s.age += dt;
  s.t += dt / stepTime(g);
  while (s.t >= 1 && c.snake === s && !g.over) { s.t -= 1; stepSnake(g); }
}
