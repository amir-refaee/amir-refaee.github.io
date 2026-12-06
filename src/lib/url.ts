const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Adds the base path to a link, for when the site isn't at the domain root. */
export const withBase = (path: string) => base + path;
