/**
 * Glosario del juego: qué significa cada palabra que aparece en fichas, marcadores y retos.
 * cell: la letra de la celda del tablero que se dibuja como ejemplo (ver render/sprites/cosmic).
 * Añadir un término es añadir una entrada aquí y ponerlo en una sección de SECTIONS.
 */
export const TERMS = {
  // Jugadas (sirven en todos los modos)
  line: { icon: '═', name: 'Línea', text: 'Una fila del tablero llena de lado a lado. Desaparece, lo de encima baja y sumas puntos.' },
  quad: { icon: '▮', name: 'Prisma', text: 'Limpiar 4 líneas de golpe, casi siempre con la barra larga (I) en un pozo de 4 filas. Es la jugada que más puntos da.' },
  multi: { icon: '≡', name: 'Doble, triple…', text: 'Limpiar 2, 3 o 4 líneas con una sola pieza. Cuantas más a la vez, más puntos.' },
  combo: { icon: '×', name: 'Combo', text: 'Limpiar líneas con piezas seguidas, sin colocar ninguna pieza que no limpie entre medias. Cada pieza más en la cadena suma puntos extra.' },
  tspin: { icon: '⟳', name: 'Giro-T', text: 'Meter la pieza T en un hueco girándola en el último momento (con tres esquinas tapadas) y limpiar así. Da muchos más puntos que una línea normal.' },
  b2b: { icon: '⇉', name: 'Back-to-back', text: 'Encadenar dos jugadas difíciles (prismas o giros-T) sin limpiar líneas sueltas en medio: la segunda vale ×1,5.' },
  perfect: { icon: '▢', name: 'Tablero vacío', text: 'Limpiar de forma que no quede ni un bloque en el tablero. Da una bonificación grande.' },
  hold: { icon: '⊙', name: 'Reserva', text: 'Un hueco donde guardas la pieza que cae para usarla más tarde (tecla C, botón o recuadro Reserva). Se puede cambiar una vez por pieza.' },
  undo: { icon: '↶', name: 'Deshacer', text: 'Vuelve a antes de la última pieza. Cuesta puntos (cada vez más) y solo existe en algunos modos; en el Viaje tienes 2 por partida.' },
  star: { icon: '★', name: 'Momento estelar', text: 'Al limpiar líneas se llena un medidor. Desde la mitad puedes activarlo (★ o V): unos segundos en los que las líneas se acumulan y valen mucho más.' },
  garbage: { icon: '▦', cell: 'G', name: 'Roca', text: 'Filas grises que salen desde abajo con un hueco. Se limpian como cualquier línea, rellenando su hueco.' },
  level: { icon: '↑', name: 'Nivel', text: 'Cada nivel hace caer las piezas más deprisa y multiplica los puntos de cada jugada.' },
  pieces: { icon: '◇', name: 'Piezas I O T S Z J L', text: 'Cada pieza se llama por la letra a la que se parece: I es la barra larga, O el cuadrado, T la te, S y Z los zigzags y J y L los ganchos.' },

  // Viaje: el tablero
  astro: { icon: '★', cell: 'A', name: 'Astro', text: 'Bloque brillante metido en la roca. Se recoge al completar la fila en la que está.' },
  dust: { icon: '◌', cell: 'D', name: 'Polvo cósmico', text: 'Bloque duro que aguanta dos líneas: la primera vez que completas su fila se agrieta (y su fila se queda), la segunda se rompe.' },
  ice: { icon: '❄', cell: 'C', name: 'Hielo', text: 'Bloque congelado: su fila no se puede limpiar. Haz una línea justo encima o justo debajo y se funde en un bloque normal.' },
  hole: { icon: '●', cell: 'H', name: 'Agujero negro', text: 'Atrae la pieza que cae hacia su columna. Al limpiar su fila se cierra y además se traga la fila de debajo.' },
  comet: { icon: '☄', cell: 'K', name: 'Cometa', text: 'Pieza de un solo bloque que a veces sale en lugar de la normal. Al caer rompe todo lo que tiene debajo en su columna (roca, polvo, hielo…).' },
  shooting: { icon: '✦', name: 'Estrella fugaz', text: 'Cruza una fila del tablero y se queda unos segundos. Si completas esa fila antes de que se apague, la atrapas y ganas puntos.' },
  boss: { icon: '♛', name: 'Jefe', text: 'La última constelación de cada tramo tiene vida. Cada línea le quita vida (más si limpias varias de golpe o en combo) y cada pocos segundos te ataca: lluvia de roca, eclipse, prisa, escarcha, polvo, agujeros o espejo.' },

  // Viaje: reglas especiales
  onlyPieces: { icon: '◇', name: 'Solo algunas piezas', text: 'En esta constelación solo salen las piezas indicadas (por ejemplo «Solo I O J L»).' },
  noHold: { icon: '⊘', name: 'Sin reserva', text: 'No puedes guardar piezas en la reserva en esta constelación.' },
  holdLimit: { icon: '⊙', name: 'Reserva limitada', text: 'Solo puedes usar la reserva el número de veces indicado en toda la partida.' },
  noRotate: { icon: '↻̸', name: 'Sin girar', text: 'Las piezas no se pueden girar: caen tal como salen.' },
  fog: { icon: '◐', name: 'Niebla', text: 'Las piezas que ya has colocado se ven medio transparentes: tendrás que recordar dónde están los huecos.' },
  accel: { icon: '»', name: 'Gravedad que acelera', text: 'Las piezas caen cada vez más deprisa según pasa el tiempo.' },

  // Viaje: la nave y el mapa
  stars: { icon: '★', name: 'Estrellas', text: 'Cada constelación da hasta 3: una por cumplir el objetivo y otra por cada uno de sus dos retos. Se juntan para abrir tramos nuevos.' },
  fuel: { icon: '⛽', name: 'Combustible', text: 'La nave tiene 5 depósitos. Despegar gasta 1 y te lo devuelven si ganas, así que solo se pierde al perder. Se recarga 1 cada 15 minutos.' },
  calm: { icon: '☾', name: 'Modo calma', text: 'Botón de la luna en el mapa: juegas sin gastar combustible, a tu ritmo y sin esperas. Se puede quitar cuando quieras.' },
  stardust: { icon: '✦', name: 'Polvo estelar', text: 'La moneda del Viaje. Se gana al superar constelaciones (sobre todo con estrellas nuevas; los jefes y las lluvias dan el doble) y se gasta en los planetas tienda.' },
  shop: { icon: '🪐', name: 'Planeta tienda', text: 'Al final de cada tramo, tras vencer a su jefe, aterrizas en un planeta donde cambias polvo estelar por poderes y combustible.' },
  powers: { icon: '❄', name: 'Poderes', text: 'Ayudas que compras en los planetas tienda. Antes de despegar tocas hasta 2 para llevarlos; se usan con su botón en la partida (o la tecla V). Los que no gastes vuelven a tu bolsa.' },
  tramo: { icon: '⟡', name: 'Tramo', text: 'El Viaje tiene 8 tramos de 6 constelaciones; cada uno presenta un elemento nuevo y termina con un jefe. Para entrar en uno nuevo necesitas un número de estrellas.' },
  hidden: { icon: '✧', name: 'Constelación oculta', text: 'Un desvío del camino. Se abre al conseguir 3 estrellas en la constelación de la que sale.' },
  event: { icon: '☔', name: 'Lluvia de estrellas', text: 'Una constelación especial que solo está una semana (botón del paraguas en el mapa). Da el doble de polvo estelar.' },
};

/** Secciones del glosario, en orden. */
export const SECTIONS = [
  { title: 'Jugadas', ids: ['line', 'multi', 'quad', 'combo', 'tspin', 'b2b', 'perfect', 'hold', 'undo', 'star', 'garbage', 'level', 'pieces'] },
  { title: 'Viaje · la nave', ids: ['stars', 'fuel', 'calm', 'stardust', 'shop', 'powers', 'tramo', 'hidden', 'event'] },
  { title: 'Viaje · el tablero', ids: ['astro', 'dust', 'ice', 'hole', 'comet', 'shooting', 'boss'] },
  { title: 'Viaje · reglas especiales', ids: ['onlyPieces', 'noHold', 'holdLimit', 'noRotate', 'fog', 'accel'] },
];
