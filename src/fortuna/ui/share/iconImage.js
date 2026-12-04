import { talismanIcon } from '../icons/talismanIcons.js';

/** Imagen (para dibujar en un lienzo) del icono de talismán `key` en el color `color`. */
export function iconImage(key, color) {
  const svg = talismanIcon(key).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" style="color:${color}" `);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  });
}
