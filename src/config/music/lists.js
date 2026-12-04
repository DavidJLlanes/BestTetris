/**
 * Listas de canciones. Cada lista vive en su carpeta de /music (archivos numerados 01-nombre.mp3).
 * `play`: se puede elegir como lista de un modo de juego en el reproductor.
 */
export const MUSIC_LISTS = [
  { id: 'menu', name: 'Menús', short: 'menús', folder: 'menu', play: false },
  { id: 'calma', name: 'Partida · calma', short: 'calma', folder: 'partida-calma', play: true },
  { id: 'flujo', name: 'Partida · flujo', short: 'flujo', folder: 'partida-flujo', play: true },
  { id: 'energia', name: 'Partida · energía', short: 'energía', folder: 'partida-energia', play: true },
  { id: 'intensa', name: 'Partida · intensa', short: 'intensa', folder: 'partida-intensa', play: true },
  { id: 'arcade', name: 'Arcade y 2 jugadores', short: 'arcade', folder: 'arcade-versus', play: true },
  { id: 'especiales', name: 'Especiales', short: 'especiales', folder: 'especiales', play: true },
  { id: 'fortuna', name: 'Fortuna', short: 'fortuna', folder: 'fortuna', play: true },
  { id: 'mosaico', name: 'Mosaico', short: 'mosaico', folder: 'mosaico', play: true },
];

export const listById = (id) => MUSIC_LISTS.find((l) => l.id === id);

/** Orden de intensidad de las listas de partida: en los modos con niveles la música sube con ellos. */
export const INTENSITY = ['calma', 'flujo', 'energia', 'intensa'];
