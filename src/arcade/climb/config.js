/** Ajustes de Plataformas (en celdas y segundos). */
export const CLIMB = {
  walk: 0.26,           // segundos por paso andando
  jump: 0.4,            // segundos por salto
  fallPerRow: 0.06,     // segundos de caída por fila
  jumpHeight: 2,        // filas que puede subir de un salto
  starTime: 24,         // segundos que dura encendida cada estrella
  starTimeMin: 12,
  starTimePerStar: 1.5, // cada estrella siguiente dura algo menos
  rise: [3, 5],         // filas por encima de la pila a las que aparece la estrella
  starPoints: 400,      // por estrella × nivel
  timePoints: 20,       // por segundo que sobraba × nivel
};

/** Filas de roca que sube una estrella apagada: 1, y una más cada 4 niveles. */
export const fadeRows = (level) => 1 + Math.floor((level - 1) / 4);

/** Segundos de vida de la estrella número n (empezando en 0). */
export const starLife = (n) => Math.max(CLIMB.starTimeMin, CLIMB.starTime - CLIMB.starTimePerStar * n);
