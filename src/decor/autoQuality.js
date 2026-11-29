import { app } from '../app/state.js';
import { perf } from '../app/perf.js';
import { decor } from './state.js';
import { applyDecor } from './applyDecor.js';

const CHECK_MS = 2500;
const STEP_DOWN = { high: 'medium', medium: 'low' };
const WATCHED = new Set(['play', 'menu', 'countdown']);

/**
 * Fotogramas perfectos: vigila el ritmo real (60 Hz, 90 o 120 en pantallas rápidas) en el menú y
 * en la partida. Si en dos mediciones seguidas no llega a ~52 fps, o el propio juego ya gasta más
 * de 9 ms por fotograma (va justo), baja un escalón la decoración. Un tirón suelto no cuenta.
 */
export function watchAutoQuality() {
  let strikes = 0;
  setInterval(() => {
    if (app.settings.quality !== 'auto' || document.hidden || !WATCHED.has(app.screen)) { strikes = 0; return; }
    const { fps, avgCostMs } = perf.stats();
    const next = STEP_DOWN[decor.quality];
    strikes = fps && (fps < 52 || avgCostMs > 9) ? strikes + 1 : 0;
    if (strikes >= 2 && next) { strikes = 0; decor.autoQuality = next; applyDecor(app.settings); }
  }, CHECK_MS);
}
