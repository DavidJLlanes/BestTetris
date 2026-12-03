/** Línea de créditos de una canción: licencia y procedencia, como piden las licencias CC BY. */
export const trackMeta = (t) => (t.custom ? 'Subida por ti · solo en este dispositivo' : `${t.license} · ${t.source}`);
