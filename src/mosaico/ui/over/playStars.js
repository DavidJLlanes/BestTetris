import { $ } from '../../../util/dom.js';
import { playSfx } from '../../../audio/index.js';

/** Las estrellas del resultado se encienden una tras otra, cada una con su nota. */
export function playStars(n) {
  const stars = [...$('mo-stars').children];
  stars.forEach((s) => s.classList.remove('on'));
  stars.slice(0, n).forEach((s, i) => setTimeout(() => { s.classList.add('on'); playSfx('mStar', { i }); }, 450 + i * 330));
}
