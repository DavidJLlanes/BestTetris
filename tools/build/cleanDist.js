import { rmSync, mkdirSync } from 'node:fs';

/** Vacía dist/ antes de compilar, para que no se queden archivos de versiones anteriores. */
export function cleanDist(root) {
  rmSync(`${root}dist`, { recursive: true, force: true });
  mkdirSync(`${root}dist`);
}
