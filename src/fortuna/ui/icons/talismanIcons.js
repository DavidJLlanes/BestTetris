/**
 * Iconos de los talismanes: trazos de 24×24, dibujados para BestTris. Cada talismán elige uno por su
 * clave `icon` y lo pinta con su color. Solo trazo (stroke) salvo los detalles marcados con F.
 */
const S = (d) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;
const F = (d) => `<path d="${d}" fill="currentColor"/>`;

export const TALISMAN_ICONS = {
  gem: S('M7 4h10l4 5-9 11L3 9z M3 9h18 M9 4l3 5 3-5 M12 9v11'),
  lens: S('M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13z M15.5 15.5 21 21 M8 8.5a3 3 0 0 1 3-2'),
  twins: S('M8 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6z M16 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6z M3 20c0-4 2.5-7 5-7s5 3 5 7 M11 20c0-4 2.5-7 5-7s5 3 5 7'),
  clover: S('M12 12C9 9 6 10 6 7.5a3 3 0 0 1 6-1 3 3 0 0 1 6 1C18 10 15 9 12 12zm0 0c-3 3-2 6-4.5 6a3 3 0 0 1-1-6M12 12c3 3 2 6 4.5 6a3 3 0 0 0 1-6 M12 12v9'),
  tower: S('M7 21V9l-2-2V3h3v2h2V3h4v2h2V3h3v4l-2 2v12z M10 21v-4a2 2 0 0 1 4 0v4 M7 9h10'),
  piggy: S('M5 12a7 5.5 0 0 1 13.5-2H20v4h-1.6a7 5 0 0 1-2.4 2.6V19h-2.5v-1.6a8 8 0 0 1-3 0V19H8v-2.4A6 6 0 0 1 5 12z M10 7.5h3.5 M16 11h.1 M3 11c.5 1 1.2 1.4 2 1.4'),
  hourglass: S('M6 3h12 M6 21h12 M7 3c0 5 5 6 5 9s-5 4-5 9 M17 3c0 5-5 6-5 9s5 4 5 9') + F('M9 19.5c1-2 2-2.5 3-2.5s2 .5 3 2.5z'),
  anchor: S('M12 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 0v14 M8 11h8 M4 13c0 5 4 8 8 8s8-3 8-8 M4 13l-1.5 2 M20 13l1.5 2'),
  peak: S('M2 20l6.5-11 4 6 3-4L22 20z M8.5 9l1.8 3 M17 6l1 1.5L19.5 5'),
  hammer: S('M14 4l6 6-2.5 2.5-6-6z M11.5 6.5 4 14l3 3 7.5-7.5 M6 15.5l-3 3 2.5 2.5 3-3'),
  feather: S('M20 4C11 4 6 10 6 18l-2 3 M6 18c7 0 12-5 13-12 M10 14h5 M12 10h5'),
  pocket: S('M5 4h14v8a7 7 0 0 1-14 0z M5 8h14 M9 12l3 3 3-3'),
  flame: S('M12 21c-4 0-6.5-2.6-6.5-6 0-4 4-6 4.5-10 2 2 6.5 5 6.5 10 0 3.4-2.5 6-4.5 6z M12 21c-1.7 0-2.8-1.2-2.8-2.8 0-2 2-3 2.3-5 1.5 1.3 3.3 2.7 3.3 5 0 1.6-1.1 2.8-2.8 2.8z'),
  sun: S('M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z M12 2.5v2.5 M12 19v2.5 M2.5 12H5 M19 12h2.5 M5.3 5.3 7 7 M17 17l1.7 1.7 M5.3 18.7 7 17 M17 7l1.7-1.7'),
  trident: S('M12 21V5 M6 4v4a6 6 0 0 0 12 0V4 M12 2.5 10.5 5h3z M6 4 4.8 6 M18 4l1.2 2 M9 21h6'),
  column: S('M5 4h14 M6 7h12 M6 18h12 M5 21h14 M8 7v11 M12 7v11 M16 7v11'),
  ladder: S('M7 3v18 M17 3v18 M7 7h10 M7 12h10 M7 17h10'),
  constellation: S('M4 17l5-6 5 3 6-9 M4 17h.1 M9 11h.1 M14 14h.1 M20 5h.1') + F('M4 15.3a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM9 9.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM14 12.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM20 3.2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6z'),
  miser: S('M4 15h16v4H4z M6 11h12v4H6z M8 7h8v4H8z M12 7V4'),
  monk: S('M12 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6z M4 21c1-5 4-9 8-9s7 4 8 9z M9.5 16.5h5'),
  breath: S('M3 9h11a3 3 0 1 0-3-3 M3 13h15a3 3 0 1 1-3 3 M3 17h7'),
  rainbow: S('M3 18a9 9 0 0 1 18 0 M6 18a6 6 0 0 1 12 0 M9 18a3 3 0 0 1 6 0'),
  window: S('M5 21V9a7 7 0 0 1 14 0v12z M12 2v19 M5 13h14 M8.5 6.5l3.5 6.5 3.5-6.5'),
  top: S('M12 2v4 M5 9h14l-7 11z M7.5 13h9 M9 9l3 11 3-11'),
  jewel: S('M5 10l3-5h8l3 5-7 10z M5 10h14 M10 5l-1 5 3 10 3-10-1-5'),
  safe: S('M4 4h16v15H4z M6 19v2 M18 19v2 M13 11.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z M16.5 9v5 M10.5 9V7'),
  collector: S('M4 6h7v6H4z M13 6h7v6h-7z M8.5 14h7v6h-7z'),
  first: S('M5 21V3 M5 4h12l-2.5 4L17 12H5') + F('M9.6 6.2h1.6V11H9.9V7.6l-.9.5-.5-1z'),
  crown: S('M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z M5 16h14'),
  echo: S('M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z M7.8 7.8a6 6 0 0 0 0 8.4 M16.2 7.8a6 6 0 0 1 0 8.4 M5 5a10 10 0 0 0 0 14 M19 5a10 10 0 0 1 0 14'),
  midas: S('M8 21V11a2 2 0 0 1 4 0V8a2 2 0 0 1 4 0v4.5a2 2 0 0 1 4 0V16c0 3-2 5-5 5z M8 13H6.5A2.5 2.5 0 0 0 4 15.5') + F('M17 2.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z'),
  glass: S('M6 3h12l-1.5 8a4.5 4.5 0 0 1-9 0z M12 15.5V21 M8 21h8 M8.5 6.5h7'),
  comet: S('M14.5 9.5 3 21 M17 3l-4 4 M21 7l-4 4 M19 2l-8 8 M22 5l-8 8') + F('M16.5 7.5a3 3 0 1 1-4.3 4.2 3 3 0 0 1 4.3-4.2z'),
  singularity: S('M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M12 4.5c4 0 7.5 3.4 7.5 7.5 M12 19.5c-4 0-7.5-3.4-7.5-7.5 M19.5 12c0 3-2 5.5-4.5 6.6 M4.5 12c0-3 2-5.5 4.5-6.6'),
  // Guardianes
  spin: S('M17 8.6A6.5 6.5 0 1 0 18.4 13 M17.6 4.6v4.3h-4.3'),
  eye: S('M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z M3 3l18 18'),
  weight: S('M8.5 7.5a3.5 3.5 0 1 1 7 0 M4 9h16l-2 11H6z M10 14h4'),
  lock: S('M6 11h12v10H6z M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11 M12 15v2'),
  bolt: S('M13 2 5 13.5h6L10 22l9-12h-6z'),
  rubble: S('M3 21h18 M4 21l2-5h5l1 5 M12 21l2-7h5l2 7 M7.5 16l1.5-4h4l-1 4'),
  moon: S('M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z'),
  coin: S('M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z M12 8v8 M14.5 9.5c-.7-.8-4.5-1-4.5 1 0 2 4.5 1 4.5 3 0 2-3.8 1.8-4.5 1'),
  one: S('M10 7l3-2v14 M9.5 19h7 M4 4l16 16'),
};

/** SVG del icono `key` (o la gema, si no existe), heredando el color del texto. */
export function talismanIcon(key) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${TALISMAN_ICONS[key] || TALISMAN_ICONS.gem}</svg>`;
}
