import { app } from './state.js';
import { stopMusic } from '../audio/index.js';
import { showOverlay } from '../ui/overlays.js';
import { resetEffects } from '../effects/resetEffects.js';
import { emit } from './bus.js';
import { forfeitGame } from './forfeit/forfeitGame.js';
import { leaveMosaico } from '../mosaico/flow/leaveMosaico.js';

/** Vuelve a la pantalla principal (una ronda de Fortuna a medias cuenta como perdida). */
export function goMenu() {
  forfeitGame();
  leaveMosaico();
  stopMusic();
  app.screen = 'menu';
  document.body.classList.remove('is-paused', 'is-arcade');
  app.game = null;
  resetEffects();
  emit('menu', { game: null });
  showOverlay('ov-menu');
}
