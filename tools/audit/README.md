# Auditoría de modos

Herramientas para comprobar que todos los juegos funcionan (no entran en `npm test`).

- `npm run audit` — juega cada modo y puzle con un jugador automático (sin navegador): sin errores, termina cuando debe, números coherentes. `node tools/audit/simulate.js slow|dumb` lo hace a ritmo humano o soltando sin mirar.
- `npm run audit:journey` — intenta ganar cada constelación del Viaje con varias semillas.
- `node tools/audit/arcadeStats.js x [ids]` — juega modos (por defecto los Arcade con personaje) a ritmo humano y resume puntos y estadísticas propias, para ajustar dificultad y trofeos.
- `node tools/audit/curve.js <id> [segundos] [semillas]` — curva de dificultad: juega el modo con tres perfiles (experto, medio y novato, que coloca mal una de cada cuatro) y dice cuánto aguanta, nivel, puntos y estadísticas propias. Guardando la salida en `<carpeta>/<id>.jsonl`, `node tools/audit/trophyReach.js <carpeta>` dice cuántas partidas de cada perfil consiguen cada trofeo Arcade.
- `npm run audit:browser [carpeta]` — en Chromium a 440x733, tablet vertical/horizontal y PC: abre cada modo desde su tarjeta, controles de teclado, táctil y mando, pausa, deshacer, fin, pantalla final, récord y consola limpia; además tutorial, Viaje, puzles y 2 jugadores. Con carpeta guarda capturas. Variables: `SIZES=iphone,pc`, `ONLY=marathon,zen`.

El jugador automático (`bot.js`) mira dos piezas por delante (la segunda solo soltando en vertical, para ir rápido); no juega con los personajes (no persigue la bola ni lleva al explorador), así que en Arcade sus cifras son un mínimo; no sabe hacer giros-T ni prismas a propósito, así que no ganar una constelación de ese tipo no es un fallo del juego.
