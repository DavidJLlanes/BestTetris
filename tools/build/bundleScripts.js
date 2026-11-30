import { build } from 'esbuild';

const TARGET = ['es2022', 'safari15', 'chrome100'];

/**
 * Empaqueta el juego desde src/boot.js en pocos archivos minimizados con huella en el nombre.
 * main.js queda en su propio trozo (boot lo carga después de sincronizar). El worker del
 * resolvedor sale aparte como dist/solverWorker.js, que es donde lo busca checkInWorker.
 * Devuelve { entry, chunks, worker } con rutas relativas a la raíz.
 */
export async function bundleScripts(root) {
  const common = { bundle: true, minify: true, format: 'esm', target: TARGET, outdir: `${root}dist`, metafile: true, logLevel: 'warning', legalComments: 'none' };
  const app = await build({ ...common, entryPoints: [`${root}src/boot.js`], splitting: true, entryNames: '[name]-[hash]', chunkNames: 'c-[hash]' });
  await build({ ...common, entryPoints: [`${root}src/puzzles/solver/solverWorker.js`], entryNames: '[name]' });
  const rel = (f) => f.slice(f.indexOf('dist/'));
  const outs = Object.entries(app.metafile.outputs).filter(([f]) => f.endsWith('.js'));
  const entry = rel(outs.find(([, o]) => o.entryPoint).at(0));
  return { entry, chunks: outs.map(([f]) => rel(f)).filter((f) => f !== entry), worker: 'dist/solverWorker.js' };
}
