/** Al fijarse tu pieza, si la rana iba encima (o saltaba hacia ella) pasa a estar sobre la pila. */
export function frogLock(g) {
  const f = g.custom.frog;
  if (!f) return;
  if (f.on.kind === 'piece') f.on = { kind: 'ground' };
  if (f.hop && f.hop.target.kind === 'piece') f.hop.target = { ...f.hop.target, kind: 'ground' };
}
