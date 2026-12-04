/**
 * Los 12 barrios de la Ciudad Neón, con 25 niveles cada uno (300 en total). Cada barrio tiene
 * su nombre, una línea que lo cuenta y sus dos colores de luz.
 */
export const LEVELS_PER_BARRIO = 25;

export const BARRIOS = [
  { id: 'muelle', name: 'Muelle Neón', line: 'Donde la ciudad enciende su primera luz', a: '#46e6ff', b: '#5cff9d' },
  { id: 'mercado', name: 'Mercado Nocturno', line: 'Puestos de farolillos que nunca cierran', a: '#ffd34f', b: '#ff9d4f' },
  { id: 'callejon', name: 'Callejón del Eco', line: 'Paredes que devuelven cada nota', a: '#c07bff', b: '#ff5fdc' },
  { id: 'jardin', name: 'Jardín de Cristal', line: 'Flores de vidrio que brillan al pasar', a: '#5cff9d', b: '#b4ff4f' },
  { id: 'avenida', name: 'Avenida Prisma', line: 'La calle que parte la luz en siete', a: '#ff5c7a', b: '#ffd34f' },
  { id: 'reloj', name: 'Plaza del Reloj', line: 'Las horas caen en forma de bloques', a: '#5c8bff', b: '#46e6ff' },
  { id: 'arcade', name: 'Distrito Arcade', line: 'Salones de máquinas que zumban de noche', a: '#ff3fd2', b: '#7a5cff' },
  { id: 'torres', name: 'Torres Espejo', line: 'Rascacielos que se miran entre sí', a: '#9fe8ff', b: '#c9b8ff' },
  { id: 'bahia', name: 'Bahía Aurora', line: 'El cielo se derrama sobre el agua', a: '#3dffb0', b: '#c07bff' },
  { id: 'alta', name: 'Ciudad Alta', line: 'Puentes de luz entre las nubes', a: '#ffb070', b: '#ff5fdc' },
  { id: 'observatorio', name: 'Observatorio', line: 'Donde se miden las estrellas', a: '#7a8bff', b: '#e6fbff' },
  { id: 'corona', name: 'Corona de Luz', line: 'La cima: aquí se enciende toda la ciudad', a: '#ffe08a', b: '#ff4fd8' },
];

export const LEVEL_COUNT = BARRIOS.length * LEVELS_PER_BARRIO;
