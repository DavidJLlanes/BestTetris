/** Etiquetas de lo que hace distinta a una constelación: [icono, texto, término del glosario]. */
export function ruleTags(level) {
  const s = level.spec, r = s.rules || {}, b = s.board || {}, tags = [];
  if (r.rotate === false) tags.push(['↻̸', 'Sin girar', 'noRotate']);
  if (r.pieces) tags.push(['◇', `Solo ${[...r.pieces].join(' ')}`, 'onlyPieces']);
  if (r.hold === false) tags.push(['⊘', 'Sin reserva', 'noHold']);
  if (r.holdLimit != null) tags.push(['⊙', `Reserva ${r.holdLimit} ${r.holdLimit === 1 ? 'vez' : 'veces'}`, 'holdLimit']);
  if (r.stackAlpha != null) tags.push(['◐', 'Niebla', 'fog']);
  if (r.accel) tags.push(['»', 'Gravedad que acelera', 'accel']);
  if (b.rows) tags.push(['▦', `${b.rows} filas de roca`, 'garbage']);
  if (b.astros) tags.push(['★', `${b.astros} astros`, 'astro']);
  if (b.dust) tags.push(['◌', `${b.dust} de polvo`, 'dust']);
  if (b.ice) tags.push(['❄', `${b.ice} de hielo`, 'ice']);
  if (b.holes) tags.push(['●', `${b.holes} ${b.holes === 1 ? 'agujero negro' : 'agujeros negros'}`, 'hole']);
  if (s.comets) tags.push(['☄', 'Cometas', 'comet']);
  if (s.shooting) tags.push(['✦', 'Estrellas fugaces', 'shooting']);
  if (s.boss) tags.push(['♛', 'Jefe', 'boss']);
  return tags;
}
