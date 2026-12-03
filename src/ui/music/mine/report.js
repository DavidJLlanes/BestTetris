/** Texto del resultado de añadir canciones: cuántas se guardaron y por qué falló cada una. */
export function report({ done, failed, extra }) {
  const parts = [];
  if (done) parts.push(`${done} ${done === 1 ? 'guardada' : 'guardadas'}.`);
  failed.forEach((f) => parts.push(`«${f.name}» no: ${f.why}.`));
  if (extra) parts.push(`${extra} de más (esta lista tiene menos huecos).`);
  return parts.join(' ');
}
