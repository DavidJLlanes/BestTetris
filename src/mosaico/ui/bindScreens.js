import { $ } from '../../util/dom.js';
import { app } from '../../app/state.js';
import { pauseMosaico, resumeMosaico } from '../flow/pauseMosaico.js';
import { startMosaico } from '../flow/startMosaico.js';
import { openMosaico } from '../flow/openMosaico.js';
import { mz } from '../flow/state.js';
import { openLevel } from './level/openLevel.js';
import { registerBack } from '../../ui/nav/navHandlers.js';

/** Pausa y resultado de Mosaico, botón de pausa de la barra y pausa al salir de la pestaña. */
export function bindScreens() {
  $('btn-pause').addEventListener('click', () => { if (app.screen === 'mosaico') pauseMosaico(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseMosaico(); });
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
