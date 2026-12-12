import { on } from '../bus.js';
import { soundReactions } from './soundReactions.js';
import { effectReactions } from './effectReactions.js';
import { hapticReactions } from './hapticReactions.js';
import { motionReactions } from './motionReactions.js';
import { showToast } from '../../ui/toast.js';
import { undoReactions } from './undoReactions.js';
import { swayReactions } from './swayReactions.js';
import { bombReactions } from './bombReactions.js';
import { powerReactions } from './powerReactions.js';
import { sparkleReactions } from './sparkleReactions.js';
import { mixReactions } from './mixReactions.js';
import { starReactions } from './starReactions.js';
import { ruleReactions } from './ruleReactions.js';
import { sceneReactions } from '../../scenes/sceneReactions.js';
import { seasonReactions } from '../../modes/seasons/seasonReactions.js';
import { arcadeReactions } from '../../arcade/reactions/arcadeReactions.js';

/** Conecta los sucesos de la partida con sonido, imagen, vibración y avisos. */
export function wireReactions() {
  motionReactions();
  soundReactions();
  effectReactions();
  sparkleReactions();
  hapticReactions();
  undoReactions();
  seasonReactions();
  sceneReactions();
  starReactions();
  mixReactions();
  swayReactions();
  bombReactions();
  powerReactions();
  arcadeReactions();
  ruleReactions();
  on('achievement', showToast);
}
