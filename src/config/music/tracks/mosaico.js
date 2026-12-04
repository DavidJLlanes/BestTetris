/** Lista «Mosaico» (carpeta music/mosaico). Créditos completos en music/CREDITOS.md. */
// role: nivel (barrios 1-6 y reto del día), alto (barrios 7-12), jefe (nivel jefe de cada barrio), libre (partida libre),
// ciudad (ciudad, ficha de nivel, tienda, álbum y resultado), victoria (al ganar un nivel).
// solo: no suena fuera de su momento (ni si se elige la lista en otro modo).
const KEVIN = { artist: 'Kevin MacLeod', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', source: 'incompetech.com', list: 'mosaico' };
const isrc = (code) => `https://incompetech.com/music/royalty-free/index.html?isrc=${code}`;

export default [
  { ...KEVIN, id: 'mosaico-01', file: '01-special-spotlight.mp3', title: 'Special Spotlight', url: isrc('USUAN1600067'), bpm: 126.0, beat: 0, role: 'nivel' },
  { ...KEVIN, id: 'mosaico-02', file: '02-show-your-moves.mp3', title: 'Show Your Moves', url: isrc('USUAN1100751'), bpm: 136.0, beat: 0, role: 'nivel' },
  { ...KEVIN, id: 'mosaico-03', file: '03-delightful-d.mp3', title: 'Delightful D', url: isrc('USUAN1600057'), bpm: 120.0, beat: 0, role: 'nivel' },
  { ...KEVIN, id: 'mosaico-04', file: '04-getting-it-done.mp3', title: 'Getting it Done', url: isrc('USUAN1800004'), bpm: 135.0, beat: 0, role: 'nivel' },
  { ...KEVIN, id: 'mosaico-05', file: '05-raving-energy-faster.mp3', title: 'Raving Energy (faster)', url: isrc('USUAN1900012'), bpm: 134.0, beat: 0, role: 'alto', solo: true },
  { ...KEVIN, id: 'mosaico-06', file: '06-long-time-coming.mp3', title: 'Long Time Coming', url: isrc('USUAN1100173'), bpm: 120.0, beat: 0, role: 'alto', solo: true },
  { ...KEVIN, id: 'mosaico-07', file: '07-cut-and-run.mp3', title: 'Cut and Run', url: isrc('USUAN1100851'), bpm: 109.0, beat: 0, role: 'alto', solo: true },
  { ...KEVIN, id: 'mosaico-08', file: '08-go-cart.mp3', title: 'Go Cart', url: isrc('USUAN1300006'), bpm: 115.0, beat: 0, role: 'jefe', solo: true },
  { ...KEVIN, id: 'mosaico-09', file: '09-the-way-out.mp3', title: 'The Way Out', url: isrc('USUAN1100045'), bpm: 128.0, beat: 0, role: 'jefe', solo: true },
  { ...KEVIN, id: 'mosaico-10', file: '10-cloud-dancer.mp3', title: 'Cloud Dancer', url: isrc('USUAN2300007'), bpm: 107.0, beat: 0, role: 'libre' },
  { ...KEVIN, id: 'mosaico-11', file: '11-beauty-flow.mp3', title: 'Beauty Flow', url: isrc('USUAN1900008'), bpm: 108.0, beat: 0, role: 'libre' },
  { ...KEVIN, id: 'mosaico-12', file: '12-digital-lemonade.mp3', title: 'Digital Lemonade', url: isrc('USUAN1700010'), bpm: 120.0, beat: 0, role: 'ciudad', solo: true },
  { ...KEVIN, id: 'mosaico-13', file: '13-eternity.mp3', title: 'Eternity', url: isrc('USUAN1600031'), bpm: 100.0, beat: 0, role: 'ciudad', solo: true },
  { ...KEVIN, id: 'mosaico-14', file: '14-super-friendly.mp3', title: 'Super Friendly', url: isrc('USUAN1100825'), bpm: 108.0, beat: 0, role: 'victoria', solo: true },
];
