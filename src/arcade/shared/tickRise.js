/**
 * Presión que sube desde abajo: cuenta atrás (c.riseT de c.riseEvery segundos) que, al acabar,
 * llama a rise(g). Se para durante las limpiezas y cuando wait(g) lo pide. Avisa 1,5 s antes.
 */
export function tickRise(g, dt, every, rise, wait = () => false) {
  const c = g.custom;
  if (c.riseT == null) { c.riseT = every; c.riseEvery = every; }
  if (g.clearing || wait(g)) return;
  const before = c.riseT;
  c.riseT -= dt;
  if (before > 1.5 && c.riseT <= 1.5) g.emit('riseWarn', {});
  if (c.riseT > 0) return;
  c.riseT = c.riseEvery = every;
  rise(g);
  g.emit('arcadeRise', {});
}
