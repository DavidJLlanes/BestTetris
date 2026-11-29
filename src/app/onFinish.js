import { app } from './state.js';
import { on, emit } from './bus.js';
import { stopMusic } from '../audio/index.js';
import { saveRecord } from '../storage/records.js';
import { renderGameOver } from '../ui/gameOverPanel.js';
import { showOverlay } from '../ui/overlays.js';

const SHOW_DELAY_MS = 900;

/** Al terminar: guarda el récord y muestra el resumen tras un respiro. */
export function watchFinish() {
  on('finish', ({ game }) => {
    app.screen = 'over';
    stopMusic();
    const isBest = saveRecord(game);
    if (isBest) emit('newBest', { game });
    const panel = game.hooks.overPanel || 'ov-over'; // el Viaje tiene su propia pantalla de resultado
    if (!game.hooks.overPanel) renderGameOver(game, isBest);
    // Al perder, un respiro más para ver cómo se apaga el tablero antes del resumen
    const wait = game.won || game.hooks.spectate ? SHOW_DELAY_MS : SHOW_DELAY_MS + 450;
    setTimeout(() => { if (app.game === game) showOverlay(panel); }, wait);
  });
}
