/**
 * Momento del día real para el cielo: amanecer, día, atardecer o noche, con el color que
 * tiñe el horizonte y lo a menudo que cruzan estrellas fugaces (segundos entre una y otra).
 */
export const SKY_PHASES = {
  dawn: { name: 'Amanecer', horizon: '#ff8a6b', glow: 0.22, meteor: [16, 30] },
  day: { name: 'Día', horizon: '#5fb8ff', glow: 0.16, meteor: [24, 40] },
  dusk: { name: 'Atardecer', horizon: '#ff5fa8', glow: 0.24, meteor: [12, 24] },
  night: { name: 'Noche', horizon: '#3b2bff', glow: 0.14, meteor: [7, 15] },
};

export function skyPhase(hour = new Date().getHours()) {
  if (hour >= 6 && hour < 9) return 'dawn';
  if (hour >= 9 && hour < 18) return 'day';
  if (hour >= 18 && hour < 21) return 'dusk';
  return 'night';
}
