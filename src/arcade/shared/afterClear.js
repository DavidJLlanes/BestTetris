/** Fila donde acaba algo que estaba en la fila y cuando se quitan las filas rows (lo de encima baja). */
export const afterClear = (y, rows) => y + rows.filter((r) => r > y).length;
