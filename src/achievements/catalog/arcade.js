import { getUnlocked } from '../../storage/achievements.js';

/** Logros de la familia Arcade: tres por modo y uno por dominarlos todos (todos los oros). */
const is = (mode) => (g) => g && g.mode === mode;
const stat = (mode, key, n) => ({ g }) => is(mode)(g) && (g.stats[key] || 0) >= n;
const score = (mode, n) => ({ g }) => is(mode)(g) && g.score >= n;
const GOLDS = ['breaker-paddles', 'invasion-wave8', 'gems-30k', 'snake-50k', 'maze-gate5', 'climb-star6'];

export default [
  { id: 'breaker-bricks', name: 'Demoledor', desc: 'Rompe 100 bloques en una partida de Rompemuros', tier: 'bronze', icon: '●', on: ['score', 'finish'], test: stat('breaker', 'bricks', 100) },
  { id: 'breaker-20k', name: 'Muro de cristal', desc: '20.000 puntos en Rompemuros', tier: 'silver', icon: '●', on: ['score', 'finish'], test: score('breaker', 20000) },
  { id: 'breaker-paddles', name: 'Portero de luz', desc: 'Devuelve la bola 40 veces en una partida de Rompemuros', tier: 'gold', icon: '●', on: ['score', 'finish'], test: stat('breaker', 'paddles', 40) },
  { id: 'invasion-wave3', name: 'Defensor', desc: 'Supera 3 oleadas en Invasión', tier: 'bronze', icon: '▲', on: ['score', 'finish'], test: stat('invasion', 'waves', 3) },
  { id: 'invasion-100', name: 'Cazadrones', desc: 'Derriba 100 drones en una partida de Invasión', tier: 'silver', icon: '▲', on: ['score', 'finish'], test: stat('invasion', 'drones', 100) },
  { id: 'invasion-wave8', name: 'Escudo planetario', desc: 'Supera 8 oleadas en Invasión', tier: 'gold', icon: '▲', on: ['score', 'finish'], test: stat('invasion', 'waves', 8) },
  { id: 'gems-pops', name: 'Joyero', desc: 'Haz estallar 10 grupos en una partida de Gemas a juego', tier: 'bronze', icon: '◆', on: ['score', 'finish'], test: stat('gems', 'gemPops', 10) },
  { id: 'gems-chain3', name: 'Cascada', desc: 'Encadena 3 estallidos seguidos en Gemas a juego', tier: 'silver', icon: '◆', on: ['score', 'finish'], test: stat('gems', 'gemChain', 3) },
  { id: 'gems-30k', name: 'Tesoro', desc: '30.000 puntos en Gemas a juego', tier: 'gold', icon: '◆', on: ['score', 'finish'], test: score('gems', 30000) },
  { id: 'snake-astros', name: 'Glotona', desc: 'La serpiente come 20 astros en una partida de Serpiente estelar', tier: 'bronze', icon: '∿', on: ['score', 'finish'], test: stat('snake', 'astros', 20) },
  { id: 'snake-long', name: 'Cola de cometa', desc: 'La serpiente llega a medir 20 en Serpiente estelar', tier: 'silver', icon: '∿', on: ['score', 'finish'], test: stat('snake', 'snakeMax', 20) },
  { id: 'snake-50k', name: 'Serpiente de luz', desc: '50.000 puntos en Serpiente estelar', tier: 'gold', icon: '∿', on: ['score', 'finish'], test: score('snake', 50000) },
  { id: 'maze-gate1', name: 'Puerta abierta', desc: 'El explorador encuentra la salida en Laberinto', tier: 'bronze', icon: '⌘', on: ['score', 'finish'], test: stat('maze', 'gates', 1) },
  { id: 'maze-ghosts', name: 'Disipador', desc: 'Deshaz 25 fantasmas en una partida de Laberinto', tier: 'silver', icon: '⌘', on: ['score', 'finish'], test: stat('maze', 'ghosts', 25) },
  { id: 'maze-gate5', name: 'Mapa completo', desc: 'Encuentra 5 salidas en una partida de Laberinto', tier: 'gold', icon: '⌘', on: ['score', 'finish'], test: stat('maze', 'gates', 5) },
  { id: 'climb-star1', name: 'Saltarín', desc: 'Alcanza una estrella en Plataformas', tier: 'bronze', icon: '★', on: ['score', 'finish'], test: stat('climb', 'stars', 1) },
  { id: 'climb-jumps', name: 'Acróbata', desc: 'Salta 60 veces en una partida de Plataformas', tier: 'silver', icon: '★', on: ['score', 'finish'], test: stat('climb', 'jumps', 60) },
  { id: 'climb-star6', name: 'Hasta el cielo', desc: 'Alcanza 6 estrellas en una partida de Plataformas', tier: 'gold', icon: '★', on: ['score', 'finish'], test: stat('climb', 'stars', 6) },
  { id: 'arcade-master', name: 'Rey de la recreativa', desc: 'Consigue los oros de todos los modos Arcade', tier: 'prism', icon: '✪', on: ['score', 'finish', 'xp'], test: () => GOLDS.every((id) => getUnlocked()[id]) },
];
