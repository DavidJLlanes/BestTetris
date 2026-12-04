/**
 * Potenciadores de Mosaico, en el orden en que se abren al avanzar por la ciudad (from = nivel al
 * que hay que llegar). aim: lo que se elige en el tablero antes de usarlo (casilla, fila o 3×3).
 * level: solo sirve en niveles. Se compran con monedas; nunca con dinero real.
 */
export const BOOSTERS = [
  { id: 'hammer', name: 'Martillo', desc: 'Rompe una casilla: un bloque, una piedra, una capa de hielo, un candado o una bomba.', price: 60, from: 8, aim: 'cell' },
  { id: 'shuffle', name: 'Cambio', desc: 'Cambia las piezas de la bandeja por otras nuevas.', price: 40, from: 12 },
  { id: 'spin', name: 'Giros +3', desc: 'Suma tres giros a la partida.', price: 30, from: 16 },
  { id: 'wild', name: 'Comodín', desc: 'Convierte la pieza elegida en un bloque suelto, que cabe en cualquier hueco.', price: 50, from: 22 },
  { id: 'rocket', name: 'Cohete', desc: 'Barre una fila entera, con todo lo que haya en ella.', price: 90, from: 31, aim: 'row' },
  { id: 'undo', name: 'Deshacer', desc: 'Quita la última pieza que pusiste. Esa pieza se pierde y el combo se corta.', price: 70, from: 41 },
  { id: 'more', name: '+5 piezas', desc: 'Cinco piezas más en un nivel. No cuentan para las estrellas.', price: 80, from: 52, level: true },
  { id: 'blast', name: 'Bomba', desc: 'Revienta un cuadro de 3×3 casillas.', price: 120, from: 66, aim: 'area' },
];

/** Potenciador por su id. */
export const boosterById = (id) => BOOSTERS.find((b) => b.id === id);

/** Unidades que se regalan al abrirse cada potenciador. */
export const BOOSTER_GIFT = 2;
