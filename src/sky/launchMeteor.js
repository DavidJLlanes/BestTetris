/** Una estrella fugaz en el elemento dado: posición, ángulo y largo al azar; solo transform y opacity. */
export function launchMeteor(el) {
  if (!el) return;
  el.style.setProperty('--mx', `${(8 + Math.random() * 45).toFixed(1)}%`);
  el.style.setProperty('--my', `${(4 + Math.random() * 38).toFixed(1)}%`);
  el.style.setProperty('--ma', `${(18 + Math.random() * 22).toFixed(1)}deg`);
  el.style.setProperty('--ml', `${Math.round(160 + Math.random() * 180)}px`);
  el.classList.remove('go');
  void el.offsetWidth;
  el.classList.add('go');
}
