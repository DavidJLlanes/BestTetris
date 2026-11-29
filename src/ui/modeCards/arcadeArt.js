/**
 * Piezas animadas que se añaden a la ilustración de los modos Arcade (en el mismo lienzo 60×50):
 * la bola que rebota, la flota que se mueve con su disparo y las gemas que brillan a punto de estallar.
 * Se animan con CSS (styles/arcade-cards.css), y solo donde la calidad lo permite.
 */
const drone = (x, y) => `<path class="art-drone" d="M${x + 3} ${y}l3 2.4v2.6h-6v-2.6zM${x} ${y + 5}h1.6v1.8H${x}zM${x + 4.4} ${y + 5}H${x + 6}v1.8h-1.6z"/>`;

export const ARCADE_ART = {
  breaker: '<g class="art-ball-path"><circle class="art-ball" cx="0" cy="0" r="3.2"/></g>',
  invasion: `<g class="art-fleet">${[4, 16, 28, 40].map((x) => drone(x, 3)).join('')}${[10, 22, 34].map((x) => drone(x, 13)).join('')}</g><rect class="art-shot" x="24.3" y="20" width="1.4" height="7" rx=".7"/>`,
  gems: '<rect class="art-pop" x="21" y="21" width="18" height="28" rx="3"/>',
};
