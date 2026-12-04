/** Mes de hoy (hora local) como 'AAAA-MM', o el de `offset` meses antes o después. */
export function albumKey(offset = 0, now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}
