/** Ajustes por defecto del jugador. */
export const DEFAULT_SETTINGS = {
  music: 50,
  sfx: 70,
  das: 150,
  arr: 30,
  ghost: true,
  shake: true,
  grid: true,
  haptics: true,
  colorblind: false,
  focus: false,
  slowmo: true,
  musical: true,      // las jugadas tocan notas de la canción
  scenes: true,       // escenas que evolucionan durante la partida
  particles: true,
  calm: false,        // reducir efectos: un solo interruptor que apaga temblor, cámara lenta, partículas y adornos animados    // partículas, estelas, salpicaduras y cámara que respira
  gems: 'prisma',     // tema de gemas (se desbloquean subiendo de nivel)
  bg: 'aurora',       // fondo
  musicStyle: 'cascada', // arreglo de la música (solo con la música generada)
  musicSource: 'songs', // songs: canciones · live: música generada en directo
  songLock: null,     // canción fijada para las partidas (id) o null
  modeLists: {},      // lista de canciones elegida para cada modo { modeId: listId }
  quality: 'auto',    // calidad de la decoración: auto | high | medium | low
  decor: { orbs: true, dust: true, facets: true, frame: true, mark: true, grain: true, live: true, tilt: true },
};
