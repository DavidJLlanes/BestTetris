/** Huecos de talismán ocupados: los de edición Negativa no cuentan. */
export const usedSlots = (run) => run.talismans.filter((t) => t.ed !== 'negativa').length;
