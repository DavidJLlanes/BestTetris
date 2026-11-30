/** ¿Toca la estrella desde (x, y)? Basta con estar en su casilla o en una de las ocho de alrededor. */
export const touchStar = (star, x, y) => !!star && Math.abs(star.x - x) <= 1 && Math.abs(star.y - y) <= 1;
