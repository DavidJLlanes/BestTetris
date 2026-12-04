/** Deja en una lista solo los textos que `known` reconoce. */
export const cleanIds = (list, known) => (Array.isArray(list) ? list.filter((id) => typeof id === 'string' && known(id)) : []);
