/**
 * Bolsas iniciales: con qué piezas empiezas la partida. counts = copias de cada pieza (I O T S Z J L);
 * mods = piezas mejoradas desde el principio; unlock = id del trofeo que la abre (sin él, abierta).
 */
export const BOLSAS = [
  { id: 'clasica', name: 'Clásica', desc: '4 de cada pieza. La de siempre.', counts: { I: 4, O: 4, T: 4, S: 4, Z: 4, J: 4, L: 4 }, color: '#46e6ff' },
  { id: 'recta', name: 'Recta', desc: 'Más barras y cuadrados, casi sin S ni Z.', counts: { I: 6, O: 5, T: 4, S: 2, Z: 2, J: 4, L: 4 }, color: '#5cff9d', unlock: 'f-sala3' },
  { id: 'dorada', name: 'Dorada', desc: 'Empiezas con 10 monedas y 3 piezas de oro.', counts: { I: 4, O: 4, T: 4, S: 4, Z: 4, J: 4, L: 4 }, mods: [['O', 'oro'], ['T', 'oro'], ['L', 'oro']], coins: 10, color: '#ffd34f', unlock: 'f-rich' },
  { id: 'cristal', name: 'De cristal', desc: 'Una pieza de cristal de cada tipo.', counts: { I: 4, O: 4, T: 4, S: 4, Z: 4, J: 4, L: 4 }, mods: [['I', 'cristal'], ['O', 'cristal'], ['T', 'cristal'], ['S', 'cristal'], ['Z', 'cristal'], ['J', 'cristal'], ['L', 'cristal']], color: '#bff3ff', unlock: 'f-color' },
  { id: 'minima', name: 'Mínima', desc: '3 de cada pieza y un hueco más para talismanes.', counts: { I: 3, O: 3, T: 3, S: 3, Z: 3, J: 3, L: 3 }, slots: 6, color: '#c07bff', unlock: 'f-sala5' },
  { id: 'sellada', name: 'Sellada', desc: 'Cuatro piezas con sello: uno de cada color.', counts: { I: 4, O: 4, T: 4, S: 4, Z: 4, J: 4, L: 4 }, seals: [['I', 'rojo'], ['O', 'dorado'], ['T', 'azul'], ['L', 'violeta']], color: '#ff4f6a', unlock: 'f-seal4' },
  { id: 'runica', name: 'Rúnica', desc: 'Empiezas con 2 runas y un hueco de runa más.', counts: { I: 4, O: 4, T: 4, S: 4, Z: 4, J: 4, L: 4 }, runas: 2, color: '#a98bff', unlock: 'f-runas6' },
  { id: 'relicario', name: 'Relicario', desc: 'Empiezas con una reliquia al azar, pero con 2 monedas menos.', counts: { I: 4, O: 4, T: 4, S: 4, Z: 4, J: 4, L: 4 }, relic: true, coins: 2, color: '#ffb13d', unlock: 'f-relic4' },
  { id: 'caotica', name: 'Caótica', desc: 'Empiezas con un talismán raro, pero con 2 piezas menos por ronda.', counts: { I: 4, O: 4, T: 4, S: 4, Z: 4, J: 4, L: 4 }, rare: true, piecesDelta: -2, color: '#ff5fdc', unlock: 'f-win' },
];

export const bolsaById = (id) => BOLSAS.find((b) => b.id === id) || BOLSAS[0];
