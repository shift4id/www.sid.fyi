/**
 * Builds the site into `.vercel/output`, the layout Vercel deploys as is:
 * hashed assets and prerendered pages under `static`, and one function for
 * the pages rendered per request.
 */
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { build } from "vite";
import type { Assets } from "./src/assets.ts";
import { secrets } from "./src/env.ts";
import { redirects } from "./vite.config.ts";

const OUT = ".vercel/output";
const STATIC = `${OUT}/static`;
const FUNCTION = `${OUT}/functions/render.func`;
const STYLES = "src/styles/global.css";
const SCRIPTS = "src/scripts/main.ts";

await rm(OUT, { recursive: true, force: true });

// 1. The stylesheet, the script, and the fonts, with hashed names.
await build({
  build: { outDir: STATIC, manifest: true, rollupOptions: { input: [STYLES, SCRIPTS] } },
});
secrets(); // Vite has loaded `.env` by now, so a missing secret stops the build here.

const manifestFile = await readFile(`${STATIC}/.vite/manifest.json`, "utf8");
const manifest = JSON.parse(manifestFile) as Record<string, { file: string }>;
await rm(`${STATIC}/.vite`, { recursive: true });
const fonts = await readdir(`${STATIC}/assets`);
const font = (style: string) => `/assets/${fonts.find((name) => name.includes(`-${style}-`))!}`;

const assets: Assets = {
  styles: `/${manifest[STYLES].file}`,
  scripts: `/${manifest[SCRIPTS].file}`,
  roman: font("normal"),
  italic: font("italic"),
};

// 2. The server code. `index.mjs` is the function; `static.mjs` renders the fixed pages.
await build({
  define: { __ASSETS__: JSON.stringify(assets) },
  build: {
    ssr: true,
    outDir: FUNCTION,
    copyPublicDir: false,
    rollupOptions: {
      input: { index: "src/server.ts", static: "src/static.ts" },
      output: { entryFileNames: "[name].mjs", chunkFileNames: "[name].mjs" },
    },
  },
});
const handler = { runtime: "nodejs26.x", handler: "index.mjs", launcherType: "Nodejs" };
await writeFile(`${FUNCTION}/.vc-config.json`, JSON.stringify(handler));

type Routes = Record<string, () => Response | Promise<Response>>;
const load = async (file: string): Promise<Routes> =>
  ((await import(path.resolve(FUNCTION, file))) as { routes: Routes }).routes;

// 3. The fixed pages and files, rendered now and written to disk.
for (const [route, render] of Object.entries(await load("static.mjs"))) {
  const file = path.join(STATIC, path.extname(route) ? route : `${route}/index.html`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, Buffer.from(await (await render()).arrayBuffer()));
}
await rm(`${FUNCTION}/static.mjs`);

// 4. How Vercel routes a request: redirects, then files, then the function.
const routes = [
  { src: "^/(.*)/$", headers: { Location: "/$1" }, status: 308 },
  ...Object.entries(redirects).map(([from, to]) => ({
    src: `^${from}$`,
    headers: { Location: to },
    status: 308,
  })),
  {
    src: "^/assets/(.*)$",
    headers: { "cache-control": "public, max-age=31536000, immutable" },
    continue: true,
  },
  { handle: "filesystem" },
  ...Object.keys(await load("index.mjs")).map((route) => ({ src: `^${route}$`, dest: "/render" })),
  { src: "^/.*$", dest: "/404.html", status: 404 },
];
await writeFile(`${OUT}/config.json`, JSON.stringify({ version: 3, routes }));
