import { TRACKS } from '../../config/music/tracks/index.js';

/** Créditos de todas las canciones: título, artista, licencia (con enlace) y obra original. */
export function renderCredits(box) {
  const ul = document.createElement('ul');
  ul.className = 'mu-credit-list';
  TRACKS.forEach((t) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = t.url; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = `«${t.title}»`;
    const lic = document.createElement('a');
    lic.href = t.licenseUrl; lic.target = '_blank'; lic.rel = 'noopener';
    lic.textContent = t.license;
    li.append(a, ` de ${t.artist} · `, lic);
    if (t.sources) li.append(document.createElement('br'), Object.assign(document.createElement('small'), { textContent: `Con muestras de ${t.sources}` }));
    ul.append(li);
  });
  const note = document.createElement('p');
  note.className = 'mu-hint';
  note.textContent = 'Canciones recortadas para encadenarse sin silencios y con el volumen igualado. Ninguna cambia de licencia.';
  box.replaceChildren(ul, note);
}
