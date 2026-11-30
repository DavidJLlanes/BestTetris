import { breakerReactions } from './breakerReactions.js';
import { invasionReactions } from './invasionReactions.js';
import { gemsReactions } from './gemsReactions.js';
import { snakeReactions } from './snakeReactions.js';
import { mazeReactions } from './mazeReactions.js';
import { climbReactions } from './climbReactions.js';

/** Sonido, luz y vibración de los modos Arcade. */
export function arcadeReactions() {
  breakerReactions();
  invasionReactions();
  gemsReactions();
  snakeReactions();
  mazeReactions();
  climbReactions();
}
