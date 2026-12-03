/** Iconos del reproductor (SVG en línea, heredan el color del botón). */
const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${d}</svg>`;
export const ICONS = {
  prev: svg('<path d="M6 5h2v14H6zM20 5v14L9 12z"/>'),
  next: svg('<path d="M16 5h2v14h-2zM4 5v14l11-7z"/>'),
  play: svg('<path d="M7 4.5v15l12.5-7.5z"/>'),
  pause: svg('<path d="M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"/>'),
  lock: svg('<path d="M7 10V7.5a5 5 0 0 1 10 0V10h1.5v11h-13V10zm2.2 0h5.6V7.5a2.8 2.8 0 0 0-5.6 0z"/>'),
  unlock: svg('<path d="M7 10V7.5a5 5 0 0 1 9.6-1.9l-2 .9A2.8 2.8 0 0 0 9.2 7.5V10h9.3v11h-13V10z"/>'),
  closed: svg('<path d="M8 10V7.5a4 4 0 0 1 8 0V10h1.5v10h-11V10zm2 0h4V7.5a2 2 0 0 0-4 0z"/>'),
};
