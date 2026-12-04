/** Lista «Fortuna» (carpeta music/fortuna). Créditos completos en music/CREDITOS.md. */
// role: ronda (rondas normales), tienda (sala, tienda y menús del modo), jefe (ronda del guardián),
// victoria (al completar la partida), alta (rondas de la sala 6 en adelante), gran (gran guardián),
// encrucijada (la pantalla de la encrucijada). solo: no suena fuera de su momento (ni si se elige la lista en otro modo).
const KEVIN = { artist: 'Kevin MacLeod', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', source: 'incompetech.com', list: 'fortuna' };
const isrc = (code) => `https://incompetech.com/music/royalty-free/index.html?isrc=${code}`;

export default [
  { ...KEVIN, id: 'fortuna-01', file: '01-ethernight-club.mp3', title: 'Ethernight Club', url: isrc('USUAN2100002'), bpm: 117.0, beat: 0.012, role: 'ronda' },
  { ...KEVIN, id: 'fortuna-02', file: '02-laserpack.mp3', title: 'Laserpack', url: isrc('USUAN1800018'), bpm: 128.0, beat: 0.012, role: 'ronda' },
  { ...KEVIN, id: 'fortuna-03', file: '03-raving-energy.mp3', title: 'Raving Energy', url: isrc('USUAN1900013'), bpm: 122.0, beat: 0.012, role: 'ronda' },
  { ...KEVIN, id: 'fortuna-04', file: '04-lobby-time.mp3', title: 'Lobby Time', url: isrc('USUAN1600054'), bpm: 128.0, beat: 0.023, role: 'tienda', solo: true },
  { ...KEVIN, id: 'fortuna-05', file: '05-club-diver.mp3', title: 'Club Diver', url: isrc('USUAN1200020'), bpm: 140.0, beat: 0.012, role: 'jefe', solo: true },
  { ...KEVIN, id: 'fortuna-06', file: '06-voxel-revolution.mp3', title: 'Voxel Revolution', url: isrc('USUAN2000025'), bpm: 122.0, beat: 0.012, role: 'victoria', solo: true },
  { ...KEVIN, id: 'fortuna-07', file: '07-cut-trance.mp3', title: 'Cut Trance', url: isrc('USUAN1100273'), bpm: 110.0, beat: 0.255, role: 'ronda' },
  { ...KEVIN, id: 'fortuna-08', file: '08-dance-monster.mp3', title: 'Dance Monster', url: isrc('USUAN1100272'), bpm: 120.0, beat: 0.464, role: 'ronda' },
  { ...KEVIN, id: 'fortuna-09', file: '09-future-cha-cha.mp3', title: 'Future Cha Cha', url: isrc('USUAN1100374'), bpm: 140.0, beat: 0.197, role: 'ronda' },
  { ...KEVIN, id: 'fortuna-10', file: '10-the-lift.mp3', title: 'The Lift', url: isrc('USUAN1500066'), bpm: 133.0, beat: 0.337, role: 'ronda' },
  { ...KEVIN, id: 'fortuna-11', file: '11-son-of-a-rocket.mp3', title: 'Son of a Rocket', url: isrc('USUAN1300045'), bpm: 110.0, beat: 0.522, role: 'tienda', solo: true },
  { ...KEVIN, id: 'fortuna-12', file: '12-shiny-tech.mp3', title: 'Shiny Tech', url: isrc('USUAN1100078'), bpm: 138.0, beat: 0.418, role: 'jefe', solo: true },
  { ...KEVIN, id: 'fortuna-13', file: '13-deep-and-dirty.mp3', title: 'Deep and Dirty', url: isrc('USUAN1900021'), bpm: 140.0, beat: 0, role: 'alta', solo: true },
  { ...KEVIN, id: 'fortuna-14', file: '14-rising-tide-faster.mp3', title: 'Rising Tide (faster)', url: isrc('USUAN1900011'), bpm: 122.0, beat: 0, role: 'alta', solo: true },
  { ...KEVIN, id: 'fortuna-15', file: '15-blue-scorpion.mp3', title: 'Blue Scorpion', url: isrc('USUAN1100304'), bpm: 130.0, beat: 0, role: 'gran', solo: true },
  { ...KEVIN, id: 'fortuna-16', file: '16-reformat.mp3', title: 'Reformat', url: isrc('USUAN1500020'), bpm: 140.0, beat: 0, role: 'gran', solo: true },
  { ...KEVIN, id: 'fortuna-17', file: '17-galactic-rap.mp3', title: 'Galactic Rap', url: isrc('USUAN2300009'), bpm: 120.0, beat: 0, role: 'encrucijada', solo: true },
  { ...KEVIN, id: 'fortuna-18', file: '18-laser-groove.mp3', title: 'Laser Groove', url: isrc('USUAN1700017'), bpm: 140.0, beat: 0, role: 'victoria', solo: true },
];
