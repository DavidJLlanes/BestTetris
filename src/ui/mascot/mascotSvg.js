/**
 * Pris, la mascota: un prisma de cristal con ojos. Las pupilas miran según --lx/--ly (-1..1) y
 * los párpados se cierran con la clase .blink. Dibujo propio en SVG, sin filtros.
 */
let n = 0;

export function mascotSvg() {
  const id = `pris${n++}`;
  return `
  <svg class="pris-svg" viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#cfe8ff"/><stop offset="1" stop-color="#b59bff"/>
      </linearGradient>
      <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ff5c7a"/><stop offset=".2" stop-color="#ff9d4f"/><stop offset=".4" stop-color="#ffd34f"/>
        <stop offset=".6" stop-color="#5cff9d"/><stop offset=".8" stop-color="#46e6ff"/><stop offset="1" stop-color="#c07bff"/>
      </linearGradient>
    </defs>
    <ellipse class="pris-shadow" cx="50" cy="94" rx="26" ry="4"/>
    <g class="pris-body">
      <path d="M50 8c3 0 5 1.6 6.6 4.3l33 57.5c3.2 5.6-.6 12.2-7 12.2H17.4c-6.4 0-10.2-6.6-7-12.2l33-57.5C45 9.6 47 8 50 8z" fill="url(#${id}a)"/>
      <path d="M50 8c3 0 5 1.6 6.6 4.3l33 57.5c3.2 5.6-.6 12.2-7 12.2H50z" fill="#8f7bff" opacity=".22"/>
      <path d="M28 78h44" stroke="url(#${id}b)" stroke-width="4" stroke-linecap="round" opacity=".9"/>
      <path d="M44 20 26 52" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>
      <g class="pris-eyes">
        <g class="pris-eye" transform="translate(39 55)"><ellipse rx="6.4" ry="7.6" fill="#1a1240"/><circle class="pris-pupil" r="2.4" cx="1.4" cy="-2.4" fill="#fff"/></g>
        <g class="pris-eye" transform="translate(61 55)"><ellipse rx="6.4" ry="7.6" fill="#1a1240"/><circle class="pris-pupil" r="2.4" cx="1.4" cy="-2.4" fill="#fff"/></g>
      </g>
      <ellipse cx="30" cy="66" rx="4.5" ry="2.6" fill="#ff7ab6" opacity=".55"/>
      <ellipse cx="70" cy="66" rx="4.5" ry="2.6" fill="#ff7ab6" opacity=".55"/>
      <path class="pris-mouth" d="M46 66q4 4 8 0" fill="none" stroke="#1a1240" stroke-width="2.4" stroke-linecap="round"/>
    </g>
  </svg>`;
}
