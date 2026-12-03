import { guardianFor } from './guardianFor.js';

/** Guardián de la ronda actual, o null si no es la ronda del guardián. */
export const currentGuardian = (run) => (run.ronda === 2 ? guardianFor(run, run.sala) : null);
