/** Monedas con su icono, para cabeceras y precios. */
export const COIN_SVG = '<svg class="coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor"/><circle cx="12" cy="12" r="6.2" fill="none" stroke="rgba(90,50,0,.45)" stroke-width="1.4"/><path d="M12 8.2l1.1 2.4 2.6.3-1.9 1.8.5 2.6-2.3-1.3-2.3 1.3.5-2.6-1.9-1.8 2.6-.3z" fill="rgba(255,255,255,.85)"/></svg>';

export const coinsHtml = (n) => `<span class="fcoins">${COIN_SVG}<b>${n}</b></span>`;
