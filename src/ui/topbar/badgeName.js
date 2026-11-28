/** Parte el nombre del jugador en letras para que puedan hacer la ola al pasar por encima. */
export function waveName(el, name) {
  el.textContent = '';
  [...name].forEach((ch, i) => {
    const s = document.createElement('span');
    s.className = 'wl';
    s.style.setProperty('--i', i);
    s.textContent = ch === ' ' ? ' ' : ch;
    el.appendChild(s);
  });
  el.setAttribute('aria-label', name);
}
