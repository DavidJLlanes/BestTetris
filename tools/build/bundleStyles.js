import { build } from 'esbuild';

/** Une todas las hojas en un solo CSS minimizado con huella en el nombre (dist/app-XXXX.css). */
export async function bundleStyles(root, list) {
  const res = await build({
    stdin: { contents: list.map((f) => `@import "./${f}";`).join('\n'), resolveDir: root, loader: 'css', sourcefile: 'app.css' },
    bundle: true, minify: true, outdir: `${root}dist`, entryNames: 'app-[hash]', write: true, metafile: true,
    external: ['*.woff2', '*.svg', '*.png', '*.webp'], target: ['safari15', 'chrome100'], logLevel: 'warning',
  });
  return Object.keys(res.metafile.outputs).map((f) => f.slice(f.indexOf('dist/')));
}
