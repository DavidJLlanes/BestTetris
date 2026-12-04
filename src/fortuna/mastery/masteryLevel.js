/** Rondas ganadas llevando un talismán para cada estrella de maestría. */
export const MASTERY_STEPS = [5, 15, 40];

/** Estrellas (0 a 3) de un talismán según las rondas que has ganado con él. */
export const masteryLevel = (n = 0) => MASTERY_STEPS.filter((s) => n >= s).length;

/** Rondas que pide la siguiente estrella (null si ya tiene las 3). */
export const nextStep = (n = 0) => MASTERY_STEPS.find((s) => n < s) ?? null;
