/**
 * Desafíos: partidas con reglas fijas. Siempre con riesgo 1 y la bolsa que digan; setup cambia la
 * partida recién creada. Se completan venciendo al guardián de la sala 8.
 */
const allMods = (mod) => (run) => { run.deck.forEach((c) => { c.mod = mod; }); };

export const DESAFIOS = [
  { id: 'neon', name: 'Ciudad de neón', desc: 'Todas tus piezas son de neón (+6 mult al limpiarse), pero cada ronda pide 4 veces más puntos.', icon: 'bolt', color: '#ff5fdc', setup: (run) => { allMods('neon')(run); run.targetMult = 4; } },
  { id: 'monje', name: 'El monje', desc: 'No puedes llevar talismanes, pero todas tus jugadas empiezan en nivel 3.', icon: 'monk', color: '#c9c3a8', setup: (run) => { run.slots = 0; for (const k of Object.keys(run.levels)) run.levels[k] = 3; } },
  { id: 'derroche', name: 'Derroche', desc: 'Empiezas con 30 monedas, pero no cobras intereses.', icon: 'coin', color: '#ffd34f', setup: (run) => { run.coins = 30; run.interestMax = 0; } },
  { id: 'relojero', name: 'El relojero', desc: '5 piezas menos por ronda, pero 7 descartes.', icon: 'hourglass', color: '#46e6ff', setup: (run) => { run.piecesDelta -= 5; run.discards = 7; } },
  { id: 'espejos', name: 'Sala de espejos', desc: 'Empiezas con Espejo, Gemelo y Resonancia, y solo tienes 4 huecos.', icon: 'echo', color: '#ff5fdc', setup: (run) => { run.slots = 4; run.talismans = ['espejo', 'gemelo', 'resonancia'].map((id) => ({ id, v: 0 })); } },
  { id: 'trio', name: 'Trío', desc: 'Tu bolsa solo tiene barras, cuadrados y T (7 de cada), pero empiezas sin monedas y los intereses llegan solo a 2.', icon: 'twins', color: '#5cff9d', bolsa: { id: 'trio', name: 'Trío', counts: { I: 7, O: 7, T: 7 } }, setup: (run) => { run.coins = 0; run.interestMax = 2; } },
];

export const desafioById = (id) => DESAFIOS.find((d) => d.id === id);
