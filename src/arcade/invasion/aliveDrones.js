/** Drones que siguen en pie. */
export const aliveDrones = (f) => (f ? f.drones.filter((d) => d.alive) : []);
