import { formatNumber } from '../../util/formatNumber.js';
import { GUARDIANS } from '../config/guardians.js';
import { GRAVITY } from '../config/balance.js';
import { riskRules } from '../config/risks.js';
import { roundTarget } from '../run/roundTarget.js';
import { roundPieces } from '../run/roundPieces.js';
import { currentGuardian } from '../run/currentGuardian.js';
import { setupRound } from './setupRound.js';
import { drawCard } from './drawCard.js';
import { holdCard } from './holdCard.js';
import { heldAtEnd } from './heldAtEnd.js';
import { lockCard } from './lockCard.js';
import { scoreRound } from './scoreRound.js';
import { clearCards } from './clearCards.js';
import { tickRound } from './tickRound.js';
import { roundHud } from './roundHud.js';
import { drawMods, activeModSprite } from '../render/drawMods.js';

/**
 * Convierte la ronda actual de una partida en un modo de juego. Trabaja sobre una copia de la
 * partida (rr): si se cierra la app a medias, la ronda empieza de nuevo; salir o reiniciar desde
 * la pausa la cuenta como perdida (forfeit).
 */
export function makeRoundMode(run) {
  const rr = structuredClone(run);
  const gid = currentGuardian(rr), guardian = gid ? { id: gid, ...GUARDIANS[gid] } : null;
  const target = roundTarget(rr), limit = roundPieces(rr, gid);
  const risk = riskRules(rr.risk);
  return {
    id: 'fortuna',
    name: 'Fortuna',
    icon: '✺',
    record: 'score',
    noRecord: true, // la marca de Fortuna es la sala a la que llegas (la guarda la partida)
    fortuna: true,
    achievementCategory: 'fortuna', // sus puntos gigantes no cuentan para los trofeos de puntuación de los demás modos
    run: rr, roundGoal: target, limit, guardian,
    ...(rr.daily || rr.seeded ? { seed: (rr.seed + rr.sala * 1009 + rr.ronda * 97) >>> 0 } : {}), // la del día y las retadas: mismas piezas para todos
    overPanel: 'ov-fresult',
    forfeit: !rr.tutorial, // salir o reiniciar a medias cuenta como ronda perdida (cerrar la app no)
    countdown: 2,
    intro: guardian ? `${guardian.name}: ${guardian.rule}` : `Consigue ${formatNumber(target)} puntos con ${limit} piezas`,
    rules: {
      levelUp: false, classicScore: false, undo: 0, star: false,
      fixedInterval: GRAVITY * risk.gravity * (guardian && guardian.gravity ? guardian.gravity : 1),
      ...(guardian ? guardian.rules : {}),
    },
    setup: (g) => setupRound(g, rr, { target, limit, guardian }),
    nextPiece: drawCard,
    onHold: holdCard,
    heldAtEnd,
    onLock: lockCard,
    scorePlay: scoreRound,
    resolveClear: clearCards,
    onTick: tickRound,
    isComplete: (g) => g.score >= target,
    progressLabel: 'Piezas',
    progress: (g) => String(Math.max(0, limit - g.stats.pieces)),
    hud: roundHud,
    drawLayer: drawMods,
    pieceOverlay: activeModSprite,
  };
}
