import { playSfx } from '../../audio/index.js';
import { vibrate } from '../../input/haptics.js';

/** Tarjeta cerrada: se sacude un instante y suena «no», sin abrir nada. */
export function nopeCard(card) {
  card.classList.remove('nope');
  void card.offsetWidth;
  card.classList.add('nope');
  playSfx('denied');
  vibrate(15);
}
