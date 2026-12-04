/**
 * Locales de cada barrio de la Ciudad Neón. Se encienden con monedas y cada uno regala una unidad
 * de su potenciador. Con los cinco encendidos, el barrio brilla entero y suma LIGHT_BONUS a todas
 * las monedas que ganes desde entonces. Los precios crecen con el barrio.
 */
export const VENUES = [
  { id: 'cafe', name: 'Cafetería', gift: 'shuffle', icon: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8.5 3.5c-.8 1.2.8 1.8 0 3M12 3.5c-.8 1.2.8 1.8 0 3"/>' },
  { id: 'cine', name: 'Cine', gift: 'spin', icon: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M7.5 6v12M16.5 6v12M3.5 10h4M3.5 14h4M16.5 10h4M16.5 14h4"/>' },
  { id: 'recreativo', name: 'Salón recreativo', gift: 'hammer', icon: '<rect x="6" y="3.5" width="12" height="17" rx="2"/><rect x="8.5" y="6" width="7" height="5" rx="1"/><circle cx="10" cy="15" r="1.3"/><path d="M14 14v2.5"/>' },
  { id: 'club', name: 'Club', gift: 'rocket', icon: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2"/><path d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3"/>' },
  { id: 'mirador', name: 'Mirador', gift: 'blast', icon: '<path d="M12 3l1.8 5.2H19l-4.2 3.2 1.6 5.1L12 13.4l-4.4 3.1 1.6-5.1L5 8.2h5.2z"/><path d="M12 17v4"/>' },
];

/** Monedas extra (en tanto por uno) por cada barrio con todos sus locales encendidos. */
export const LIGHT_BONUS = 0.1;

/** Precio del local k del barrio b. */
export const venuePrice = (b, k) => Math.round(((40 + k * 25) * (1 + b * 0.35)) / 5) * 5;
