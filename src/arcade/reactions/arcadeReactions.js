import { breakerReactions } from './breakerReactions.js';
import { invasionReactions } from './invasionReactions.js';
import { gemsReactions } from './gemsReactions.js';
import { snakeReactions } from './snakeReactions.js';
import { mazeReactions } from './mazeReactions.js';
import { climbReactions } from './climbReactions.js';
import { meteorReactions } from './meteorReactions.js';
import { pinballReactions } from './pinballReactions.js';
import { frogReactions } from './frogReactions.js';
import { riseReactions } from './riseReactions.js';

/** Sonido, luz y vibración de los modos Arcade. */
export function arcadeReactions() {
  breakerReactions();
  invasionReactions();
  gemsReactions();
  snakeReactions();
  mazeReactions();
  climbReactions();
  meteorReactions();
  pinballReactions();
  frogReactions();
  riseReactions();
}
