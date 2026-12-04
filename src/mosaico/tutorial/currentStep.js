import { TUT_STEPS } from './steps.js';
import { tut } from './tutorialState.js';

/** Paso del tutorial que toca ahora, o null si no hay tutorial. */
export const currentStep = () => (tut.on ? TUT_STEPS[tut.step] || null : null);
