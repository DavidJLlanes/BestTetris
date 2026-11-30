/** Índice del trozo de serpiente que ocupa (x, y), o -1. */
export const onBody = (s, x, y) => (s ? s.body.findIndex(([bx, by]) => bx === x && by === y) : -1);
