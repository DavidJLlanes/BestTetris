const day = (v) => (typeof v === 'string' ? v : '');

/**
 * Reto del día de Mosaico al fusionar: el último día ganado es el más reciente de los dos (fechas
 * 'AAAA-MM-DD', se comparan como texto) y la racha viaja con él; si es el mismo día, la mayor.
 * El nivel fijado para hoy es el del día más nuevo (si es el mismo, el de este dispositivo).
 * Así otro dispositivo nunca deja cobrar dos veces el mismo día ni infla la racha.
 */
export function mosaicoDaily(a, b, out) {
  const la = day(a.dailyLast), lb = day(b.dailyLast);
  if (la || lb) {
    const win = la === lb ? null : la > lb ? a : b;
    out.dailyLast = la > lb ? la : lb;
    out.dailyStreak = win ? win.dailyStreak || 0 : Math.max(a.dailyStreak || 0, b.dailyStreak || 0);
  }
  const pa = a.dailyPick, pb = b.dailyPick;
  if (pa || pb) out.dailyPick = !pb || (pa && day(pa.key) >= day(pb.key)) ? pa : pb;
  return out;
}
