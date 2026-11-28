/**
 * En pantallas táctiles no hay «pasar por encima»: al tocar un botón de la barra superior se
 * reproduce su animación una vez (clase .play), igual que al pasar el ratón.
 */
export function bindTapPlay() {
  const bar = document.querySelector('.topbar');
  bar.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.icon-btn, .badge');
    if (!b) return;
    b.classList.remove('play');
    void b.offsetWidth;
    b.classList.add('play');
    clearTimeout(b._playT);
    b._playT = setTimeout(() => b.classList.remove('play'), 900);
  });
}
