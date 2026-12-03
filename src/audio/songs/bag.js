/**
 * Orden aleatorio sin repetir: cada lista baraja sus canciones y las va sacando; cuando se acaban
 * vuelve a barajar, sin empezar por la que acaba de sonar.
 */
const bags = new Map();

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function drawFrom(key, pool, lastId) {
  if (!pool.length) return null;
  let bag = (bags.get(key) || []).filter((id) => pool.some((t) => t.id === id));
  if (!bag.length) {
    bag = shuffle(pool.map((t) => t.id));
    if (bag.length > 1 && bag[0] === lastId) bag.push(bag.shift());
  }
  const id = bag.shift();
  bags.set(key, bag);
  return pool.find((t) => t.id === id);
}
