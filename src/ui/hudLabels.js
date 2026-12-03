import { on } from '../app/bus.js';

/**
 * Títulos de las casillas del marcador. Un modo con `hud.labels` (Fortuna) los cambia al empezar;
 * los demás vuelven a los de siempre.
 */
const DEFAULT = { score: 'Puntos', level: 'Nivel', time: 'Tiempo', best: 'Récord' };

export function watchHudLabels() {
  on('gameStart', ({ game }) => {
    const labels = { ...DEFAULT, ...(game.hooks.hud ? game.hooks.hud.labels : {}) };
    for (const [k, v] of Object.entries(labels)) {
      const el = document.querySelector(`.stat-${k} > span`);
      if (el && k !== 'lines') el.textContent = v; // la de líneas la pone levelHint (progressLabel)
    }
  });
}
