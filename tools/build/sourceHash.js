import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const FOLDERS = ['src', 'styles'];

function walk(root, dir, out) {
  for (const name of readdirSync(join(root, dir)).sort()) {
    const rel = `${dir}/${name}`;
    if (statSync(join(root, rel)).isDirectory()) walk(root, rel, out);
    else out.push(rel);
  }
  return out;
}

/** Huella de todo lo que entra en la versión publicada (dev.html, src y styles): si cambia, toca `npm run build`. */
export function sourceHash(root) {
  const hash = createHash('sha256');
  const files = ['dev.html', ...FOLDERS.flatMap((d) => walk(root, d, []))];
  for (const f of files) hash.update(`${f}\n`).update(readFileSync(join(root, f)));
  return hash.digest('hex').slice(0, 16);
}
