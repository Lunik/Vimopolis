/* « Réduire les animations » : le néon reste, mais rien ne tremble, ne clignote ni ne défile. */
export const RM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
