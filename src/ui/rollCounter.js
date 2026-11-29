/**
 * Cifra que sube rodando hasta su valor en lugar de saltar de golpe: recorre la diferencia
 * con una curva suave en unos 0,45 s. Si el valor baja (partida nueva, deshacer), salta.
 */
const DUR = 0.45;

export function rollCounter() {
  let from = 0, to = 0, shown = 0, start = 0;
  return (target, now = performance.now()) => {
    if (target !== to) {
      if (target < shown) { from = to = shown = target; return target; }
      from = shown; to = target; start = now;
    }
    if (shown === to) return shown;
    const k = Math.min(1, (now - start) / 1000 / DUR);
    const e = 1 - Math.pow(1 - k, 3);
    shown = k >= 1 ? to : Math.round(from + (to - from) * e);
    return shown;
  };
}
