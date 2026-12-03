/**
 * Doble toque para lo que no se puede deshacer: el primer toque cambia el texto del botón para
 * pedir confirmación durante 3 s; el segundo devuelve true.
 */
export function confirmTap(btn, ask) {
  if (btn.dataset.asking) { delete btn.dataset.asking; btn.textContent = btn.dataset.label; return true; }
  btn.dataset.label = btn.textContent;
  btn.dataset.asking = '1';
  btn.textContent = ask;
  setTimeout(() => { if (btn.dataset.asking) { delete btn.dataset.asking; btn.textContent = btn.dataset.label; } }, 3000);
  return false;
}
