import { COLOR_NAMES } from '../../config/colorNames.js';

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/**
 * Tipos de objetivo de un nivel: cómo se cuenta lo conseguido y cómo se nombra.
 * Cada objetivo del nivel es { kind, need } (y color, en las misiones de color).
 */
export const GOAL_KINDS = {
  score: { label: () => 'Puntos', value: (g) => g.score, text: (o) => `Consigue ${o.need.toLocaleString('es-ES')} puntos` },
  lines: { label: () => 'Líneas', value: (g) => g.lines, text: (o) => `Limpia ${plural(o.need, 'línea', 'filas o columnas')}` },
  combo: { label: () => 'Combo', value: (g) => g.bestCombo, text: (o) => `Encadena un combo de ×${o.need}` },
  multi: { label: () => 'Dobles', value: (g) => g.multis, text: (o) => `Limpia 2 o más líneas a la vez ${plural(o.need, 'vez', 'veces')}` },
  gems: { label: () => 'Gemas', value: (g) => g.gems, text: (o) => `Recoge ${plural(o.need, 'gema', 'gemas')} limpiando sus líneas` },
  ice: { label: () => 'Hielo', value: (g) => g.iceBroken, text: (o) => `Rompe ${plural(o.need, 'bloque de hielo', 'bloques de hielo')}` },
  locks: { label: () => 'Candados', value: (g) => g.locksBroken, text: (o) => `Abre ${plural(o.need, 'candado', 'candados')} limpiando a su lado` },
  bombs: { label: () => 'Bombas', value: (g) => g.defused, text: (o) => `Desactiva ${plural(o.need, 'bomba', 'bombas')} antes de que estallen` },
  color: { label: (o) => `Líneas ${COLOR_NAMES[o.color].many}`, value: (g, o) => g.colorLines[o.color] || 0, text: (o) => `Limpia ${plural(o.need, 'línea', 'líneas')} con piezas ${COLOR_NAMES[o.color].many}` },
};
