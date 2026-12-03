/** Lista «Fortuna» (carpeta music/fortuna). Créditos completos en music/CREDITOS.md. */
// role: ronda (rondas normales), tienda (sala, tienda y menús del modo), jefe (ronda del guardián),
// victoria (al completar la partida). solo: no suena fuera de su momento (ni si se elige la lista en otro modo).
const KEVIN = { artist: 'Kevin MacLeod', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', source: 'incompetech.com', list: 'fortuna' };
const isrc = (code) => `https://incompetech.com/music/royalty-free/index.html?isrc=${code}`;

export default [
  { ...KEVIN, id: 'fortuna-01', file: '01-ethernight-club.mp3', title: 'Ethernight Club', url: isrc('USUAN2100002'), bpm: 117.0, beat: 0.012, role: 'ronda' },
  { ...KEVIN, id: 'fortuna-02', file: '02-laserpack.mp3', title: 'Laserpack', url: isrc('USUAN1800018'), bpm: 128.0, beat: 0.012, role: 'ronda' },
  { ...KEVIN, id: 'fortuna-03', file: '03-raving-energy.mp3', title: 'Raving Energy', url: isrc('USUAN1900013'), bpm: 122.0, beat: 0.012, role: 'ronda' },
  { ...KEVIN, id: 'fortuna-04', file: '04-lobby-time.mp3', title: 'Lobby Time', url: isrc('USUAN1600054'), bpm: 128.0, beat: 0.023, role: 'tienda', solo: true },
  { ...KEVIN, id: 'fortuna-05', file: '05-club-diver.mp3', title: 'Club Diver', url: isrc('USUAN1200020'), bpm: 140.0, beat: 0.012, role: 'jefe', solo: true },
  { ...KEVIN, id: 'fortuna-06', file: '06-voxel-revolution.mp3', title: 'Voxel Revolution', url: isrc('USUAN2000025'), bpm: 122.0, beat: 0.012, role: 'victoria', solo: true },
];
