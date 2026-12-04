/**
 * Cromo del álbum en SVG: fondo de neón con el color del cromo, su motivo y su número. Sin
 * conseguir es una silueta oscura con un interrogante.
 */
export function cardSvg(card, i, owned) {
  const h = card.hue, id = `mc${h}x${i}`;
  if (!owned) return `<svg class="ma-svg" viewBox="0 0 60 80" aria-hidden="true"><rect x="1" y="1" width="58" height="78" rx="8" fill="#120e33" stroke="#2e2864" stroke-dasharray="4 3"/><text x="30" y="47" text-anchor="middle" font-size="22" font-weight="800" fill="#3a3370">?</text><text x="30" y="72" text-anchor="middle" font-size="8" fill="#3a3370">${i + 1}</text></svg>`;
  return `<svg class="ma-svg" viewBox="0 0 60 80" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h} 90% 22%)"/><stop offset="1" stop-color="hsl(${(h + 50) % 360} 85% 12%)"/></linearGradient></defs><rect x="1" y="1" width="58" height="78" rx="8" fill="url(#${id})" stroke="hsl(${h} 100% 70%)" stroke-width="1.5"/><circle cx="30" cy="34" r="20" fill="hsl(${h} 100% 60%)" opacity=".16"/><g transform="translate(14 18) scale(1.33)" fill="none" stroke="hsl(${h} 100% 82%)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 3px hsl(${h} 100% 60%))">${card.path}</g><text x="30" y="72" text-anchor="middle" font-size="8" font-weight="700" fill="hsl(${h} 100% 85%)">${i + 1}</text></svg>`;
}
