/**
 * Paseo guiado por las pantallas de Fortuna con la partida de práctica. Cada pantalla tiene sus
 * bocadillos; el último de cada una espera a que pulses lo resaltado (wait) para seguir.
 */
export const TOUR = {
  'ov-fsala': [
    { spot: 'fs-rounds', text: 'Esto es una sala: tres rondas. Cada una te pide unos puntos (el objetivo) con pocas piezas. La tercera la vigila un guardián que cambia una regla.' },
    { spot: 'fs-rounds', text: 'En las partidas de verdad cada ronda trae además un contrato: un encargo, como «haz un triple», que paga monedas extra si lo cumples. Y tras cada guardián te espera una encrucijada con dos caminos.' },
    { spot: 'fs-mine', text: 'Tus talismanes. Cada uno suma puntos o multiplicador en tus jugadas, de izquierda a derecha. Empiezas con Rubí: +4 mult.' },
    { spot: 'fs-play', text: 'Vamos a jugar una ronda de práctica. Pulsa el botón.', wait: true },
  ],
  'ov-fresult': [
    { spot: 'fr-rows', text: 'Al ganar una ronda cobras monedas: por la ronda, 1 por cada 3 piezas que te sobren y 1 de interés por cada 5 monedas que guardes (hasta 5).' },
    { spot: 'fr-next', text: 'Con las monedas se compra en la tienda. Entra.', wait: true },
  ],
  'ov-fshop': [
    { spot: 'fh-tal', text: 'Talismanes: el corazón de tu partida. Busca los que se potencian entre sí. Caben 5 y puedes vender los que sobren.' },
    { spot: 'fh-prism', text: 'Prismas: suben de nivel una jugada para siempre. Si haces muchos dobles, sube el doble.' },
    { spot: 'fh-serv', text: 'Taller: cambia tu bolsa de piezas. Quita las que no quieras, duplica las buenas o mejóralas con oro, cristal, brillo o neón.' },
    { spot: 'fh-mine', text: 'Dos talismanes concretos pueden fundirse en uno más fuerte: cuando lleves los dos, aquí saldrá el botón. Y cada ronda que ganas con un talismán le da maestría: con sus estrellas te cuesta menos.' },
    { spot: 'fh-coins', text: 'Gastar o ahorrar: cada 5 monedas guardadas te dan 1 más al ganar la ronda.' },
    { spot: 'fh-next', text: 'Ya sabes lo esencial. Compra algo si quieres probar y termina el tutorial.', wait: true },
  ],
};
