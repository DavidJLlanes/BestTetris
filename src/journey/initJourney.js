import { $ } from '../util/dom.js';
import { onOpen, topOverlay } from '../ui/overlays.js';
import { map } from './map/mapState.js';
import { initMap } from './map/initMap.js';
import { runMap } from './map/mapLoop.js';
import { resizeMap } from './map/resizeMap.js';
import { aimAt } from './map/camera.js';
import { tramoAt } from './map/skyColor.js';
import { tapNode } from './ui/tapNode.js';
import { buildNodeButtons, refreshNodeButtons } from './ui/nodeButtons.js';
import { registerNav } from '../ui/nav/navHandlers.js';
import { padMapNav } from './ui/padMapNav.js';
import { renderMapHud, renderFuel, renderTramo } from './ui/mapHud.js';
import { bindBag, pickedBag } from './ui/bagPicker.js';
import { cardLevel, openLevelCard, refreshLevelCard } from './ui/levelCard.js';
import { bindLevelTerms } from './ui/levelTerms.js';
import { bindResultPanel, lastResult } from './ui/resultPanel.js';
import { bindShopPanel } from './ui/shopPanel.js';
import { bindAtlasPanel } from './ui/atlasPanel.js';
import { bindShareMap } from './ui/shareMap.js';
import { mapToast } from './ui/toast.js';
import { openJourney } from './ui/openJourney.js';
import { replayFlight } from './map/ship/replayFlight.js';
import { launchLevel } from './launchLevel.js';
import { watchJourney } from './watchJourney.js';
import { getJourney, saveJourney } from './progress/journeyStore.js';
import { eventOfWeek } from './progress/eventOfWeek.js';
import { goMenu } from '../app/goMenu.js';
import { playAgain } from '../app/playAgain.js';
import { playSfx } from '../audio/index.js';

let fuelTick = 0;

/** Conecta el Viaje: mapa, fichas, resultado, tienda, Atlas, compartir y las partidas. */
export function initJourney() {
  const visible = () => !$('ov-journey').hidden;
  initMap($('jm-canvas'), { onTap: tapNode, isVisible: visible });
  buildNodeButtons(tapNode);
  registerNav('ov-journey', padMapNav); // mando y flechas por las paradas y los botones del mapa
  map.onFrame = (dt) => {
    renderTramo(Math.floor(tramoAt(map.cam.y)));
    fuelTick += dt;
    if (fuelTick > 1) { fuelTick = 0; renderFuel(); }
    // Al cerrar una ficha (volver al mapa), la cámara se aleja otra vez
    if (map.zoomTo === 1 && !map.zoomDone && topOverlay() === $('ov-journey')) { map.zoomTo = 0; aimAt(map.byId[map.sel]); }
  };
  onOpen('ov-journey', () => { refreshNodeButtons(map.sel); requestAnimationFrame(() => { resizeMap(); renderMapHud(); runMap(); }); });
  bindBag(getJourney);
  bindLevelTerms();
  bindResultPanel();
  bindShopPanel();
  bindAtlasPanel();
  bindShareMap();
  watchJourney();
  $('jc-play').addEventListener('click', () => {
    const level = cardLevel();
    if (!level || !launchLevel(level, pickedBag())) { playSfx('denied'); return; }
    map.zoomTo = 0; map.zoom = 0;
  });
  $('jr-continue').addEventListener('click', () => { const r = lastResult(); goMenu(); openJourney({ result: r }); });
  $('jr-again').addEventListener('click', playAgain); // sin combustible, playAgain lleva a la ficha
  const setCalm = (on) => {
    const p = getJourney();
    p.calm = on;
    saveJourney();
    renderMapHud();
    mapToast(on ? 'Modo calma: despegar ya no gasta combustible' : 'Modo piloto: cada despegue gasta 1 de combustible (se devuelve si ganas)');
  };
  $('jm-calm').addEventListener('click', () => setCalm(!getJourney().calm));
  $('jc-lock').addEventListener('click', (e) => {
    if (!e.target.closest('#jc-calm')) return;
    playSfx('ui');
    setCalm(true);
    refreshLevelCard();
    $('jc-play').focus({ preventScroll: true });
  });
  $('jm-replay').addEventListener('click', () => { playSfx('ui'); if (!replayFlight()) mapToast('La nave aún no ha volado'); });
  $('jm-event').addEventListener('click', () => { playSfx('ui'); openLevelCard(eventOfWeek().level); });
}
