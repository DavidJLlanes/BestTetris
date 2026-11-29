import { breakerReactions } from './breakerReactions.js';
import { invasionReactions } from './invasionReactions.js';
import { gemsReactions } from './gemsReactions.js';

/** Sonido, luz y vibración de los modos Arcade. */
export function arcadeReactions() {
  breakerReactions();
  invasionReactions();
  gemsReactions();
}
