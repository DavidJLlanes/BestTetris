/** Frase de la racha de días: anima a no perderla sin agobiar. */
export function streakLine(s) {
  if (s.current >= 2 && !s.playedToday) return `🔥 ${s.current} días seguidos · juega hoy y no la pierdes`;
  if (s.current >= 2) return `🔥 ${s.current} días seguidos · ¡vas como un tiro!`;
  if (s.playedToday) return '🔥 Hoy ya has jugado · vuelve mañana y empieza la racha';
  return '🔥 Juega hoy y empieza una racha nueva';
}
