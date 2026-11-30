/** Pone en sw.js la lista de archivos que se guardan al instalar (la página y lo empaquetado). */
export function writeShell(sw, files) {
  const list = ['./', './index.html', './manifest.webmanifest', './assets/favicon.svg', './assets/icon-192.png', './assets/icon-512.png', './assets/fonts/inter-var.woff2', ...files.map((f) => `./${f}`)];
  return sw.replace(/const SHELL = \[[^\]]*\];/, `const SHELL = ${JSON.stringify(list).replace(/","/g, '", "')};`);
}
