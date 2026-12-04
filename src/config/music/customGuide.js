/**
 * Música propia: cómo debe ser cada canción de una lista para que el juego se siga sintiendo bien,
 * y el volumen al que se iguala al reproducirla (el mismo que las originales).
 */
export const CUSTOM_GUIDE = {
  menu: { tip: 'Tranquila y envolvente, 90-120 BPM, sin golpes fuertes ni voces que distraigan.', lufs: -16 },
  calma: { tip: 'Relajada pero con pulso, 100-120 BPM. Ambient, deep house o lo-fi electrónico.', lufs: -16 },
  flujo: { tip: 'Ritmo constante que invita a concentrarse, 118-126 BPM. House o techno melódico.', lufs: -14 },
  energia: { tip: 'Con empuje y graves marcados, 124-132 BPM. Techno, trance o progressive.', lufs: -14 },
  intensa: { tip: 'Rápida y potente para los niveles altos, 130-150 BPM. Hard trance o techno duro.', lufs: -14 },
  arcade: { tip: 'Divertida y con mucho gancho, 120-140 BPM. Chiptune, electro o synthwave.', lufs: -14 },
  especiales: { tip: 'Tus favoritas, las que más te emocionen. Cualquier ritmo con energía.', lufs: -14 },
  fortuna: { tip: 'Rondas: house hipnótico, 115-128 BPM. Tienda: algo relajado. Guardián: intensa, 135-145 BPM. Victoria: corta y alegre.', lufs: -14 },
  mosaico: { tip: 'Niveles: house alegre, 120-136 BPM. Barrios altos y jefes: más duras. Ciudad: tranquila. Victoria: corta y feliz.', lufs: -14 },
};

/** Normas comunes a todas las canciones propias. */
export const CUSTOM_RULES = {
  maxBytes: 10 * 1024 * 1024,
  minSecs: 30,
  maxSecs: 10 * 60,
  exts: ['mp3', 'm4a', 'aac', 'ogg', 'oga', 'opus', 'wav', 'flac', 'webm'],
};
