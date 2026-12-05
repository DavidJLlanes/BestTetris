/*
 * BestTris · service worker. Hace el juego instalable y jugable sin conexión.
 * Estrategia: la página se pide siempre a la red (revalidando) y apunta a los archivos empaquetados
 * de su versión, que llevan huella en el nombre y salen directos de la caché. Así nunca se mezclan
 * versiones tras un git pull y las visitas repetidas casi no piden nada.
 * SHELL lo escribe `npm run build`. Sube CACHE_VERSION al publicar para empezar con una caché limpia.
 */
const CACHE_VERSION = 'besttris-v115';
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./assets/favicon.svg", "./assets/icon-192.png", "./assets/icon-512.png", "./assets/fonts/inter-var.woff2", "./dist/app-QSKUK3UE.css", "./dist/boot-VJ73UOBG.js", "./dist/c-PQFTIBOX.js", "./dist/c-OGFZRRIY.js", "./dist/solverWorker.js"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Archivos que no cambian nunca con el mismo nombre: lo empaquetado lleva una huella (dist/c-AB12CD34.js)
// y las imágenes y fuentes solo cambian al subir CACHE_VERSION. Salen de la caché sin preguntar a la red.
const IMMUTABLE = /\/dist\/[^/]+-[A-Z0-9]{8}\.(js|css)$|\/assets\//;

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.includes('/api/')) return; // cuentas y progreso: siempre directo al servidor, nunca en caché
  if (url.pathname.includes('/music/')) return; // canciones: las sirve el navegador por partes (Range) con su propia caché
  if (IMMUTABLE.test(url.pathname)) {
    e.respondWith(caches.open(CACHE_VERSION).then((cache) => cache.match(req).then((hit) => hit || fetch(req, { cache: 'reload' })
      .then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; }))));
    return;
  }
  // Solo la portada del juego se guarda como index.html; abrir otra página (dev.html, un .json…) no la pisa.
  const isHome = req.mode === 'navigate' && /\/(index\.html)?$/.test(url.pathname);
  const key = isHome ? './index.html' : req;
  // El resto (la página, el manifiesto): red primero y revalidando, así siempre es la última versión.
  // Sin conexión, la copia guardada.
  e.respondWith(caches.open(CACHE_VERSION).then((cache) => fetch(req, { cache: 'no-cache' })
    .then((res) => { if (res && res.ok) cache.put(key, res.clone()); return res; })
    .catch(() => cache.match(key, { ignoreSearch: true }).then((hit) => hit || Response.error()))));
});
