import { NO_STORE } from "@/data/cache";
import type { Routes } from "@/respond";
import { html } from "@/respond";
import { notFound, serverError } from "@/routes/errors";
import { jukebox } from "@/routes/jukebox";
import { library } from "@/routes/library";
import { nowPlaying } from "@/routes/now-playing";

/** Everything rendered per request. Vercel caches each answer at its edge. */
export const routes: Routes = {
  "/jukebox": jukebox,
  "/library": library,
  "/api/now-playing": nowPlaying,
};

/** A route that throws becomes the error page, never a crash. */
export async function handle(request: Request): Promise<Response> {
  const route = routes[new URL(request.url).pathname];
  if (!route) return html(notFound(), { status: 404, cacheControl: NO_STORE });

  try {
    return await route();
  } catch (error) {
    console.error(`${request.url} failed`, error);
    return html(serverError(), { status: 500, cacheControl: NO_STORE });
  }
}

/** Vercel's Node.js runtime calls `fetch` on the default export. */
export default { fetch: handle };
