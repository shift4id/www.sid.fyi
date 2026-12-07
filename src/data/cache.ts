/** `Cache-Control` for Vercel's edge: fresh for `seconds`, then served stale while it refreshes. */
export const edgeCache = (seconds: number, staleSeconds: number): string =>
  `public, max-age=0, s-maxage=${String(seconds)}, stale-while-revalidate=${String(staleSeconds)}`;

export const NO_STORE = "no-store";
