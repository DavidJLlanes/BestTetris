/**
 * Piezas animadas que se añaden a la ilustración de los modos Arcade (en el mismo lienzo 60×50):
 * la bola que rebota, la flota que se mueve con su disparo, las gemas que brillan a punto de estallar,
 * la serpiente que repta hacia su astro, el explorador camino del portal, el héroe que sube saltando,
 * el meteorito que cae y el rayo que lo derriba, la bola entre los flippers y la rana que salta de hoja en hoja.
 * Se animan con CSS (styles/arcade-cards.css), y solo donde la calidad lo permite.
 */
const drone = (x, y) => `<path class="art-drone" d="M${x + 3} ${y}l3 2.4v2.6h-6v-2.6zM${x} ${y + 5}h1.6v1.8H${x}zM${x + 4.4} ${y + 5}H${x + 6}v1.8h-1.6z"/>`;

export const ARCADE_ART = {
  breaker: '<g class="art-ball-path"><circle class="art-ball" cx="0" cy="0" r="3.2"/></g>',
  invasion: `<g class="art-fleet">${[4, 16, 28, 40].map((x) => drone(x, 3)).join('')}${[10, 22, 34].map((x) => drone(x, 13)).join('')}</g><rect class="art-shot" x="24.3" y="20" width="1.4" height="7" rx=".7"/>`,
  gems: '<rect class="art-pop" x="21" y="21" width="18" height="28" rx="3"/>',
  snake: '<circle class="art-astro" cx="55" cy="15" r="2.8"/><path class="art-snake" d="M5 25H25V15H45" pathLength="50"/>',
  maze: '<circle class="art-portal" cx="55" cy="15" r="3.6"/><circle class="art-walker" cx="5" cy="45" r="2.8"/><circle class="art-ghost" cx="50" cy="40" r="3"/>',
  climb: '<rect class="art-hero" x="12" y="32.5" width="6" height="7" rx="1.8"/>',
  meteor: '<g class="art-rock"><path class="art-rock-tail" d="M28 2 36 12" /><circle cx="37" cy="13" r="3.6"/></g><rect class="art-beam" x="37.2" y="16" width="1.6" height="24" rx=".8"/><rect class="art-cannon" x="34" y="46" width="8" height="3" rx="1.5"/>',
  pinball: '<path class="art-flip art-flip-l" d="M1 25 15 30"/><path class="art-flip art-flip-r" d="M59 25 45 30"/><circle class="art-pinball" cx="30" cy="10" r="3"/>',
  frog: '<rect class="art-leaf art-leaf-a" x="34" y="20" width="16" height="4.4" rx="2.2"/><rect class="art-leaf art-leaf-b" x="10" y="8" width="13" height="4.4" rx="2.2"/><ellipse class="art-frog" cx="17" cy="37" rx="4.2" ry="3"/>',
};
