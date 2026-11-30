/** ¿Está en la salida o pegado a ella (de lado, arriba o abajo)? */
export const atExit = (exit, x, y) => !!exit && Math.abs(exit.x - x) + Math.abs(exit.y - y) <= 1;
