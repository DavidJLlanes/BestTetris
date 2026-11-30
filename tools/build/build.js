/**
 * Versión publicada: une y minimiza todo el juego en dist/ y escribe index.html y la lista del
 * service worker. Uso: npm run build (tras cualquier cambio en dev.html, src o styles; una prueba avisa).
 * Para desarrollar sin compilar, abre dev.html, que carga los módulos sueltos.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { cleanDist } from './cleanDist.js';
import { styleList } from './styleList.js';
import { bundleStyles } from './bundleStyles.js';
import { bundleScripts } from './bundleScripts.js';
import { writeIndex } from './writeIndex.js';
import { writeShell } from './writeShell.js';
import { sourceHash } from './sourceHash.js';

const root = new URL('../..', import.meta.url).pathname;
const dev = readFileSync(`${root}dev.html`, 'utf8');
cleanDist(root);
const [css] = await bundleStyles(root, styleList(dev));
const js = await bundleScripts(root);
writeFileSync(`${root}index.html`, writeIndex(dev, { css, ...js }));
writeFileSync(`${root}sw.js`, writeShell(readFileSync(`${root}sw.js`, 'utf8'), [css, js.entry, ...js.chunks, js.worker]));
writeFileSync(`${root}dist/build.json`, `${JSON.stringify({ source: sourceHash(root), css, ...js }, null, 2)}\n`);
console.log(`Compilado: ${css}, ${js.entry} y ${js.chunks.length} trozos`);
