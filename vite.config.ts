import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { type Connect, defineConfig, loadEnv, type Plugin } from "vite";

type Routes = Record<string, () => Response | Promise<Response>>;

/** Serves the site's own routes in development, the way the build and Vercel do. */
const site = (): Plugin => ({
  name: "site",
  configureServer(server) {
    const answer = async (path: string): Promise<Response | undefined> => {
      // A trailing slash redirects to the path without it, as the build tells Vercel to.
      if (path.length > 1 && path.endsWith("/"))
        return new Response(null, { status: 308, headers: { Location: path.slice(0, -1) } });

      // Loaded per request, so an edit shows on reload.
      const modules = await Promise.all(
        ["/src/static.ts", "/src/server.ts"].map((id) => server.ssrLoadModule(id)),
      );
      return (Object.assign({}, ...modules.map((module) => module.routes)) as Routes)[path]?.();
    };

    const serve =
      (fallback?: string): Connect.NextHandleFunction =>
      async (req, res, next) => {
        try {
          const path = fallback ?? new URL(req.url ?? "/", "http://localhost").pathname;
          const response = await answer(path);
          if (!response) return next();
          res.writeHead(response.status, Object.fromEntries(response.headers));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (error) {
          next(error);
        }
      };

    server.middlewares.use(serve());
    // The 404 page goes last, after Vite has had its chance to serve a source or public file.
    return () => server.middlewares.use(serve("/404.html"));
  },
});

export default defineConfig(({ mode }) => {
  // Secrets come from `.env` locally and from the project settings on Vercel.
  Object.assign(process.env, { ...loadEnv(mode, process.cwd(), ""), ...process.env });

  return {
    appType: "custom",
    plugins: [tailwindcss(), site()],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    oxc: { jsx: { runtime: "automatic", importSource: "@/jsx", development: false } },
    server: { port: 2000, strictPort: true },
  };
});
