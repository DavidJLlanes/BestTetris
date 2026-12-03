/** ¿Tiene la partida esta reliquia? */
export const hasRelic = (run, id) => !!(run && run.relics && run.relics.includes(id));
