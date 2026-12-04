import { $ } from '../../util/dom.js';
import { app } from '../../app/state.js';
import { pauseMosaico, resumeMosaico } from '../flow/pauseMosaico.js';
import { startMosaico } from '../flow/startMosaico.js';
import { openMosaico } from '../flow/openMosaico.js';
import { mz } from '../flow/state.js';
import { openLevel } from './level/openLevel.js';
import { finishMosaico } from '../flow/finishMosaico.js';
import { registerBack } from '../../ui/nav/navHandlers.js';

/** Pausa y resultado de Mosaico, botón de pausa de la barra y pausa (o guardado del final) al salir de la pestaña. */
export function bindScreens() {
  $('btn-pause').addEventListener('click', () => { if (app.screen === 'mosaico') pauseMosaico(); });
  const away = () => { // al salir de la app: una partida ya terminada se guarda ya, sin esperar a enseñar el resultado
    if (app.screen === 'mosaico' && mz.game && mz.game.over) finishMosaico(); else pauseMosaico();
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) away(); });
  addEventListener('pagehide', away);
  $('mpause-resume').addEventListener('click', resumeMosaico);
  registerBack('ov-mpause', () => { resumeMosaico(); return true; });
  $('mpause-restart').addEventListener('click', () => startMosaico(mz.kind));
  $('mpause-quit').addEventListener('click', () => openMosaico({ fromGame: true }));
  $('mo-again').addEventListener('click', (e) => {
    const next = +e.currentTarget.dataset.next;
    if (next) openLevel(next, { fromGame: true }); else startMosaico(mz.kind);
  });
  $('mo-retry').addEventListener('click', () => startMosaico(mz.kind));
  $('mo-hub').addEventListener('click', () => openMosaico({ fromGame: true }));
}
