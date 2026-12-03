/** Título a partir del nombre del archivo: sin extensión, sin número delante y sin guiones bajos. */
export function slotName(fileName) {
  const base = fileName.replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[_]+/g, ' ').replace(/^\s*\d{1,3}\s*[-.)·]?\s*/, '').trim();
  return (base || fileName).slice(0, 80);
}
