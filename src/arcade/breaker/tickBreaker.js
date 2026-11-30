import { pieceCellSet } from '../shared/pieceCellSet.js';
import { linesDelta } from '../shared/linesDelta.js';
import { raiseGarbage } from '../../core/game/raiseGarbage.js';
import { stepBall } from './stepBall.js';
import { unstick } from './unstick.js';
import { breakBrick } from './breakBrick.js';
import { bounceOffPiece } from './bounceOffPiece.js';
import { keepVertical } from './keepVertical.js';
import { loseBall } from './loseBall.js';
import { launchBall } from './launchBall.js';
import { BREAKER, brickRise } from './config.js';
import { tickRise } from '../shared/tickRise.js';
import { riseRow } from '../shared/riseRow.js';

const MAX_BALLS = 3;

/** Un paso de Rompemuros: el muro sube, mueve las bolas, rompe bloques, devuelve con la pieza y saca bolas nuevas. */
export function tickBreaker(g, dt) {
  const c = g.custom;
  if (linesDelta(g) >= 4 && c.balls.length < MAX_BALLS) { launchBall(g); g.emit('multiBall', { count: c.balls.length }); }
  if (c.owedRows && !g.clearing) { raiseGarbage(g, c.owedRows, g.random); c.owedRows = 0; if (g.over) return; }
  // El muro avanza: cada poco sube una fila de ladrillos que solo la bola (o tus líneas) quitan
  tickRise(g, dt, brickRise(g.level), (gg) => riseRow(gg, BREAKER.rowColors, 2)); if (g.over) return;
  if (!c.balls.length) {
    c.relaunch -= dt;
    if (c.relaunch <= 0 && !g.clearing) launchBall(g, c.launchCol);
    return;
  }
  const pieceSet = pieceCellSet(g);
  for (const b of [...c.balls]) {
    unstick(g, b, pieceSet);
    b.age += dt;
    const result = stepBall(g, b, dt, pieceSet, (hit, axis, down) => {
      if (!hit) { g.emit('ballWall', { x: b.x, y: b.y }); return; }
      if (hit.piece) {
        if (axis !== 'y' || !down) { g.emit('ballWall', { x: b.x, y: b.y }); return; } // de lado o por debajo: solo rebota
        bounceOffPiece(g, b);
        g.score += BREAKER.paddlePoints * g.level;
        g.stats.paddles = (g.stats.paddles || 0) + 1;
        g.emit('paddle', { x: b.x, y: b.y, count: g.stats.paddles });
      } else breakBrick(g, hit.x, hit.y);
    });
    keepVertical(b);
    b.trail.unshift([b.x, b.y]);
    if (b.trail.length > BREAKER.trail) b.trail.pop();
    if (result === 'lost') { loseBall(g, b); if (g.over) return; }
  }
}
