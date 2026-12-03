import { ROUND_STEPS, TUTORIAL_TARGET } from './roundSteps.js';

/**
 * Ajusta la ronda de práctica: caída lenta, sin reserva, piezas de sobra y se gana al terminar
 * los pasos (src/fortuna/tutorial/watchTutorialRound.js los va dando).
 */
export function tutorialRound(mode) {
  const setup = mode.setup;
  return {
    ...mode,
    roundGoal: TUTORIAL_TARGET, limit: 30,
    intro: 'Tutorial: aprende a puntuar',
    rules: { ...mode.rules, fixedInterval: 1.6, hold: false },
    setup: (g) => { setup(g); Object.assign(g.custom, { target: TUTORIAL_TARGET, limit: 30, tut: { step: 0, advancing: false } }); },
    isComplete: (g) => g.custom.tut.step >= ROUND_STEPS.length,
    progressLabel: 'Paso',
    progress: (g) => `${Math.min(g.custom.tut.step + 1, ROUND_STEPS.length)}/${ROUND_STEPS.length}`,
    hud: { ...mode.hud, labels: { ...mode.hud.labels, lines: 'Paso' } },
  };
}
