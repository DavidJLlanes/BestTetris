import { on } from '../../app/bus.js';
import { app } from '../../app/state.js';
import { createPiece } from '../../core/pieces/createPiece.js';
import { showHint, hideHint } from '../../tutorial/hint.js';
import { playSfx } from '../../audio/index.js';
import { ROUND_STEPS } from './roundSteps.js';

const AFTER_MS = 5200; // lo que se lee la explicación antes del paso siguiente
const isTut = (g) => !!(g && g.custom && g.custom.tut);

/** Prepara un paso: tablero, pieza (con su carta) y qué hacer. */
function begin(g, retry = false) {
  const t = g.custom.tut, step = ROUND_STEPS[t.step];
  if (!step || g.over) return;
  t.advancing = false;
  t.locked = false;
  t.begun = true;
  step.setup(g);
  g.cur = createPiece(step.piece);
  g.lockTimer = 0;
  g.custom.curCard = step.card || null;
  g.emit('spawn', { piece: g.cur, tutorial: true });
  showHint(retry ? `Casi. ${step.ask}` : step.ask, `${t.step + 1} / ${ROUND_STEPS.length}`);
  document.getElementById('hint').classList.add('low');
}

/**
 * Ronda guiada del tutorial: da cada paso, explica la jugada al hacerla y repite el paso si la
 * pieza cae donde no era. Al acabar los pasos la ronda se gana sola (tutorialRound.isComplete).
 */
export function watchTutorialRound() {
  on('fortunaPlay', ({ game }) => {
    if (!isTut(game)) return;
    const t = game.custom.tut, step = ROUND_STEPS[t.step];
    if (!step || t.advancing || !step.ok(game.custom.cascade.play)) return;
    t.advancing = true;
    playSfx('levelUp');
    showHint(step.after, '¡Bien!');
    t.step++;
    if (t.step < ROUND_STEPS.length) setTimeout(() => { if (app.game === game) begin(game); }, AFTER_MS);
  });
  on('lock', ({ game }) => { if (isTut(game)) game.custom.tut.locked = true; });
  on('spawn', ({ game, tutorial }) => {
    if (!isTut(game) || tutorial) return;
    const t = game.custom.tut;
    if (!t.begun) { begin(game); return; } // la primera pieza de la ronda (tras la cuenta atrás)
    if (t.locked && !t.advancing && t.step < ROUND_STEPS.length) setTimeout(() => { if (app.game === game && !t.advancing) begin(game, true); }, 250);
  });
  on('finish', ({ game }) => { if (isTut(game)) { hideHint(); document.getElementById('hint').classList.remove('low'); } });
}
