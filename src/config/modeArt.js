/**
 * Ilustración de cada modo para su tarjeta: un trocito de tablero de 6×5 que cuenta de qué va.
 * a/b = colores del modo · w = línea de luz a punto de romperse · r = roca · g = pieza fantasma
 * · s = estrella · . = vacío. Se dibuja como SVG fijo (sin capas animadas: seguro en Brave).
 */
export const MODE_ART = {
  tutorial: ['..aa..', '..a...', '......', 'b....b', 'bbb.bb'],
  journey: ['s....s', '..s...', '....s.', '.s....', '...s.s'],
  fortuna: ['..s...', '.aaa..', '..a.s.', 'wwwwww', 'bbbb.b'],
  mosaico: ['.aa...', '.a..bb', 'wwwwww', 'b.bb.b', 'bb.bbb'],
  daily: ['..aa..', '.aaaa.', '..aa..', 'b.bb.b', 'bbbbbb'],
  puzzles: ['......', '.a..a.', 'aa.aaa', 'bb.bbb', 'bbbbb.'],
  marathon: ['...a..', '..aaa.', '......', 'b.bbbb', 'wwwwww'],
  sprint: ['.a....', '.a....', '.a....', 'wwwwww', 'wwwwww'],
  ultra: ['....a.', '...aa.', '...a..', 'bb.bbb', 'wwwwww'],
  master: ['......', '..aa..', '..aa..', 'bbb.bb', 'bbbbbb'],
  purist: ['......', '...a..', '..aaa.', 'bbbb.b', 'bbbb.b'],
  zen: ['......', '......', '..aa..', '.aaaa.', 'bbbbbb'],
  dig: ['..aa..', '..a...', 'r.rrrr', 'rr.rrr', 'rrrr.r'],
  tide: ['..a...', '.aa...', 'r.rrrr', 'rrr.rr', 'rrrrr.'],
  shadow: ['..aa..', '...a..', 'gg..gg', 'g.gggg', 'gggg.g'],
  seasons: ['s...s.', '..s...', '..aa..', 'bb.bbb', 'bbbbb.'],
  sway: ['.a....', '.aa...', '..a...', '...bbb', 'bbbbbb'],
  chaos: ['s.a..s', '.aaa..', 'b..s.b', 'bb.bbb', 'b.bbbb'],
  powers: ['..s...', '.sas..', '..s...', 'bb.bbb', 'wwwwww'],
  drift: ['s.....', '...s..', '..aa..', '.aa..s', 'bbbbbb'],
  breaker: ['......', '......', '..aaa.', 'bbb.bb', 'b.bbbb'],
  invasion: ['......', '......', '......', '..a...', 'bbabbb'],
  gems: ['......', '......', '..ww..', 'bbww.b', 'bbwwbb'],
  snake: ['......', '......', '......', 'b....b', 'bb.bbb'],
  maze: ['......', '..rrr.', '..r...', 'r.r.rr', 'rrr..r'],
  climb: ['.....s', '......', '....b.', '..bbb.', 'bbbbbb'],
  meteor: ['......', '......', '......', 'bb.bbb', 'bbbbbb'],
  pinball: ['......', '......', '......', 'ww.www', 'bbbb.b'],
  frog: ['......', '......', '......', '......', 'b.bbbb'],
};
