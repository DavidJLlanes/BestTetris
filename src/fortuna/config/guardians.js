/**
 * Guardianes: la tercera ronda de cada sala. Cada uno cambia una regla para fastidiar.
 * rules: reglas de la partida que cambia · custom: estado de la ronda que cambia. minSala: los
 * más duros no salen antes de esa sala.
 */
export const GUARDIANS = {
  zurdo: { name: 'El Diestro', rule: 'Solo puedes girar hacia la derecha', icon: 'spin', color: '#ff9d4f', rules: { noCcw: true } },
  niebla: { name: 'La Niebla', rule: 'No ves las piezas siguientes', icon: 'eye', color: '#9fa8ff', rules: { previews: 0 } },
  peso: { name: 'El Peso', rule: 'Las piezas caen el doble de rápido', icon: 'weight', color: '#ff5c7a', gravity: 0.5 },
  cerrojo: { name: 'El Cerrojo', rule: 'No puedes reservar piezas', icon: 'lock', color: '#c07bff', rules: { hold: false } },
  prisa: { name: 'La Prisa', rule: 'Las piezas se fijan en cuanto tocan', icon: 'bolt', color: '#ffd34f', rules: { lockDelay: 0.08 } },
  escombro: { name: 'El Escombro', rule: 'Empiezas con 4 filas de escombros', icon: 'rubble', color: '#a7a3b8', rules: { garbageRows: 4 } },
  sombra: { name: 'La Sombra', rule: 'Tu pila es casi invisible', icon: 'moon', color: '#6c5cff', rules: { stackAlpha: 0.14 } },
  avaro: { name: 'El Avaro', rule: 'Tu primer talismán no funciona', icon: 'coin', color: '#ffb13d', mute: 1 },
  austero: { name: 'El Austero', rule: 'Solo tienes 16 piezas', icon: 'hourglass', color: '#46e6ff', pieces: 16 },
  simple: { name: 'El Exigente', rule: 'Las líneas simples no puntúan', icon: 'one', color: '#5cff9d', noSimple: true },
  manco: { name: 'La Mano Atada', rule: 'No puedes descartar piezas', icon: 'hammer', color: '#ff7a5c', noDiscard: true, minSala: 2 },
  mudo: { name: 'El Mudo', rule: 'No puedes usar runas jugando', icon: 'monk', color: '#a98bff', noRunas: true },
  muro: { name: 'El Muro', rule: 'Pide un 50 % más de puntos', icon: 'column', color: '#d0c8ff', targetMult: 1.5, minSala: 3 },
  silencio: { name: 'El Silencio', rule: 'Tus dos primeros talismanes no funcionan', icon: 'anchor', color: '#7d8bff', mute: 2, minSala: 3 },
  ciego: { name: 'El Ciego', rule: 'No ves dónde caerá la pieza', icon: 'eye', color: '#8fd3ff', rules: { ghost: false } },
  llano: { name: 'El Llano', rule: 'Las mejoras y sellos de tus piezas no funcionan', icon: 'feather', color: '#c9c3a8', noMods: true, minSala: 4 },
  // Grandes guardianes: solo en la sala 8 y cada 8 salas en el modo sin fin.
  coloso: { name: 'El Coloso', rule: 'Pide un 50 % más de puntos', icon: 'weight', color: '#ff5c2a', targetMult: 1.5, grand: true },
  tormenta: { name: 'La Tormenta', rule: 'Las piezas caen el doble de rápido y no ves las siguientes', icon: 'bolt', color: '#46e6ff', gravity: 0.5, rules: { previews: 0 }, grand: true },
  vacio: { name: 'El Vacío', rule: 'Tus tres primeros talismanes no funcionan', icon: 'singularity', color: '#9a5cff', mute: 3, grand: true },
  corona: { name: 'La Corona', rule: 'Ni las simples ni las dobles puntúan', icon: 'crown', color: '#ffd34f', noSimple: ['simple', 'doble'], grand: true },
  eclipse: { name: 'El Eclipse', rule: 'Tu pila es casi invisible y no ves dónde caerá la pieza', icon: 'moon', color: '#c9c3ff', rules: { stackAlpha: 0.14, ghost: false }, grand: true },
};

export const GUARDIAN_IDS = Object.keys(GUARDIANS);
export const GRAND_IDS = GUARDIAN_IDS.filter((id) => GUARDIANS[id].grand);
/** Las salas de gran guardián: la 8 y cada 8 después. */
export const isGrandSala = (sala) => sala % 8 === 0;
