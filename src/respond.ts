import type { Html } from "@/jsx/jsx-runtime";

export type Routes = Record<string, () => Response | Promise<Response>>;

export const html = (
  page: Html,
  { status = 200, cacheControl }: { status?: number; cacheControl?: string } = {},
): Response =>
  new Response(page.value, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      ...(cacheControl && { "Cache-Control": cacheControl }),
    },
  });

/** `Cache-Control` for Vercel's edge: fresh for `seconds`, then served stale while it refreshes. */
export const edgeCache = (seconds: number, staleSeconds: number): string =>
  `public, max-age=0, s-maxage=${String(seconds)}, stale-while-revalidate=${String(staleSeconds)}`;

export const NO_STORE = "no-store";
