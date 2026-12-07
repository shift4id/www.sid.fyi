import { readFile } from "node:fs/promises";
import { Renderer } from "@takumi-rs/core";
import type { Html } from "@/jsx/jsx-runtime";
import { colors } from "@/site";

/** Only run at build time, from the project root: the web font, read once. */
const renderer = readFile(
  "node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2",
).then(async (data) => {
  const renderer = new Renderer();
  await renderer.registerFont({ name: "Newsreader", data });
  return renderer;
});

/** Every image is set in the font's 72pt display cut. */
const base = `display:flex;width:100%;height:100%;font-family:Newsreader;font-variation-settings:'opsz' 72;color:${colors.foreground};line-height:1`;

async function png(page: Html, width: number, height: number): Promise<Response> {
  const image = await (await renderer).render(page.value, { width, height, format: "png" });
  return new Response(image, { headers: { "Content-Type": "image/png" } });
}

/** The icon: the "SA" monogram on tiffany blue. */
export const renderMonogram = (size: number, fontSize: number): Promise<Response> =>
  png(
    <div
      style={`${base};align-items:center;justify-content:center;background:${colors.highlight};font-size:${String(fontSize)}px`}
    >
      SA
    </div>,
    size,
    size,
  );

/** A share image: the page's title and tagline, set the way the site is. */
export const renderCard = (title: string, tagline: string): Promise<Response> =>
  png(
    <div
      style={`${base};flex-direction:column;justify-content:space-between;padding:72px 80px;background:${colors.background}`}
    >
      <div
        style={`display:flex;justify-content:space-between;align-items:center;font-size:34px;color:${colors.muted}`}
      >
        <div style="display:flex">sid.fyi</div>
        <div
          style={`display:flex;width:44px;height:44px;background:${colors.highlight};border:1px solid ${colors.ink}`}
        />
      </div>
      <div style="display:flex;flex-direction:column;gap:28px">
        <div style="display:flex;font-size:132px;letter-spacing:-0.02em">{title}</div>
        <div style={`display:flex;font-size:44px;color:${colors.muted}`}>{tagline}</div>
      </div>
    </div>,
    1200,
    630,
  );
