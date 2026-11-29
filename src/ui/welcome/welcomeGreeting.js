/** Saludo según la hora del día. */
export function welcomeGreeting(name, hour = new Date().getHours()) {
  const hi = hour < 6 ? 'Buenas noches' : hour < 13 ? 'Buenos días' : hour < 21 ? 'Buenas tardes' : 'Buenas noches';
  return name && name !== 'Jugador' ? `${hi}, ${name}` : `${hi}`;
}
