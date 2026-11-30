/**
 * index.html publicado a partir de dev.html: una sola hoja de estilo, el script empaquetado
 * y precarga de sus trozos para que el navegador los pida todos a la vez.
 */
export function writeIndex(html, { css, entry, chunks }) {
  const head = [`<link rel="stylesheet" href="${css}">`, ...chunks.map((c) => `<link rel="modulepreload" href="${c}">`)].join('\n  ');
  return `<!-- Generado por npm run build desde dev.html: no editar a mano. -->\n${html
    .replace(/(\s*<link rel="stylesheet" href="styles\/[^"]+">)+/, `\n  ${head}`)
    .replace('<script type="module" src="src/boot.js"></script>', `<script type="module" src="${entry}"></script>`)}`;
}
