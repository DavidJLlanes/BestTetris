import { bindDaily } from './ui/daily/bindDaily.js';
import { bindChallenges } from './ui/challenges/bindChallenges.js';
import { bindHub } from './ui/hub/bindHub.js';
import { bindSala } from './ui/sala/bindSala.js';
import { bindResult } from './ui/result/bindResult.js';
import { bindShop } from './ui/shop/bindShop.js';
import { bindDeck } from './ui/deck/bindDeck.js';
import { bindCascadeView } from './ui/play/cascadeView.js';
import { bindTalismanBar } from './ui/play/talismanBar.js';
import { bindFortunaSide } from './ui/play/fortunaSide.js';
import { watchFortuna } from './flow/watchFortuna.js';
import { watchRoundSounds } from './audio/watchRoundSounds.js';
import { onOpen } from '../ui/overlays.js';
import { renderPlays } from './ui/plays/renderPlays.js';
import { renderCollection } from './ui/collection/renderCollection.js';
import { watchTutorialRound } from './tutorial/watchTutorialRound.js';
import { watchTour } from './tutorial/watchTour.js';
import { bindPreviewView } from './ui/play/previewView.js';
import { bindRoundTools } from './ui/play/roundTools.js';
import { bindPack } from './ui/pack/bindPack.js';
import { bindEvent } from './ui/event/bindEvent.js';

/** Conecta Fortuna: pantallas, cascada, barra de talismanes y el cierre de cada ronda. */
export function initFortuna() {
  bindHub();
  bindChallenges();
  bindDaily();
  bindSala();
  bindResult();
  bindShop();
  bindDeck();
  bindCascadeView();
  bindPreviewView();
  bindRoundTools();
  bindPack();
  bindEvent();
  bindTalismanBar();
  bindFortunaSide();
  onOpen('ov-fplays', renderPlays);
  onOpen('ov-fcollection', renderCollection);
  watchFortuna();
  watchRoundSounds();
  watchTutorialRound();
  watchTour();
}
