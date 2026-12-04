const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

/** Iconos de la barra de potenciadores (y de la tienda). */
export const BOOST_ICONS = {
  rotate: svg('<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4.5H15"/>'),
  hammer: svg('<path d="M13.5 3.5l7 7-2.8 2.8-7-7z"/><path d="M12 8.5l-8.2 8.2a1.6 1.6 0 0 0 0 2.3l.2.2a1.6 1.6 0 0 0 2.3 0l8.2-8.2"/>'),
  shuffle: svg('<path d="M3.5 7h3.2l10.6 10H20.5"/><path d="M3.5 17h3.2L17.3 7H20.5"/><path d="M18 4.5L20.5 7 18 9.5M18 14.5l2.5 2.5-2.5 2.5"/>'),
  spin: svg('<path d="M17 12a5 5 0 1 1-1.5-3.6"/><path d="M17 5.5v3.5h-3.5"/><path d="M19 17.5h4M21 15.5v4"/>'),
  wild: svg('<path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 6L12 16.7l-5.3 2.9 1.1-6-4.4-4.1 6-.8z"/>'),
  rocket: svg('<path d="M9.5 14.5l-2-2C8.6 7.3 12.6 3.8 20.5 3.5c-.3 7.9-3.8 11.9-9 13z"/><circle cx="15" cy="9" r="1.7"/><path d="M7.5 16.5c-1.6.6-3 2.3-3 4 1.7 0 3.4-1.4 4-3"/>'),
  undo: svg('<path d="M9 14.5L4 9.5l5-5"/><path d="M4 9.5h10a5.5 5.5 0 0 1 0 11h-3.5"/>'),
  more: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>'),
  blast: svg('<circle cx="10" cy="14.5" r="6.5"/><path d="M14.6 9.9l1.9-1.9"/><path d="M16.5 8c.4-1.8 2-2.6 3.6-2"/><path d="M20.6 2.6v1.6M22.2 4.2h-1.6"/><path d="M7.2 12.6a3 3 0 0 1 2.2-1.6"/>'),
  lock: svg('<rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
};

/** Moneda de Mosaico (rellena, para precios y saldo). */
export const COIN_ICON = '<svg class="mz-coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#ffcf4a"/><circle cx="12" cy="12" r="6.6" fill="none" stroke="#b8860b" stroke-width="1.6"/><path d="M12 8.4l1.1 2.4 2.5.3-1.9 1.7.5 2.5L12 14l-2.2 1.3.5-2.5-1.9-1.7 2.5-.3z" fill="#b8860b"/></svg>';
