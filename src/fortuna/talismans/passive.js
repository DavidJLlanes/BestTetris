/** Cuántos talismanes con ese id tienes (los pasivos se leen fuera de las jugadas). */
export const countOf = (run, id) => (run.talismans || []).filter((t) => t.id === id).length;
