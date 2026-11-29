/**
 * «Reducir efectos»: un solo interruptor para quien prefiere un juego tranquilo. Al activarlo
 * guarda cómo estaban el temblor, la cámara lenta, las partículas y la luz viva del fondo y los
 * apaga; al desactivarlo los deja como estaban. Las animaciones de adorno las corta el CSS (.calm).
 */
const KEYS = ['shake', 'slowmo', 'particles'];

export function toggleCalm(s, on) {
  if (on) {
    s.calmSaved = { ...Object.fromEntries(KEYS.map((k) => [k, s[k]])), live: s.decor.live };
    KEYS.forEach((k) => { s[k] = false; });
    s.decor.live = false;
  } else if (s.calmSaved) {
    KEYS.forEach((k) => { s[k] = s.calmSaved[k]; });
    s.decor.live = s.calmSaved.live;
    delete s.calmSaved;
  }
  s.calm = on;
}
