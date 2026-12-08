import { readFile } from "node:fs/promises";
import { Renderer } from "@takumi-rs/core";
import type { Html } from "@/jsx/jsx-runtime";
import type { Routes } from "@/respond";
import { colors, fullName, pages, siteDescription } from "@/site";

/** Only run at build time, from the project root: the web font, read once. */
const renderer = readFile(
  "node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2",
).then(async (data) => {
  const takumi = new Renderer();
  await takumi.registerFont({ name: "Newsreader", data });
  return takumi;
});

/** Every image is set in the font's 72pt display cut. */
const base = `display:flex;width:100%;height:100%;font-family:Newsreader;font-variation-settings:'opsz' 72;color:${colors.foreground};line-height:1`;

async function png(page: Html, width: number, height: number): Promise<Response> {
  const image = await (await renderer).render(page.value, { width, height, format: "png" });
  return new Response(image, { headers: { "Content-Type": "image/png" } });
}

/** The icon: the card's square, on its own. */
const renderIcon = (size: number): Promise<Response> =>
  png(
    <div style={`${base};background:${colors.background}`}>
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 100 100">
        <rect x="20" y="20" width="60" height="60" fill={colors.highlight} />
      </svg>
    </div>,
    size,
    size,
  );

const renderCard = (title: string, tagline: string): Promise<Response> =>
  png(
    <div
      style={`${base};flex-direction:column;justify-content:space-between;padding:72px 80px;background:${colors.background}`}
    >
      <div
        style={`display:flex;justify-content:space-between;align-items:center;font-size:34px;color:${colors.muted}`}
      >
        <div style="display:flex">sid.fyi</div>
        <div style={`display:flex;width:44px;height:44px;background:${colors.highlight}`} />
      </div>
      <div style="display:flex;flex-direction:column;gap:28px">
        <div style="display:flex;font-size:132px;letter-spacing:-0.02em">{title}</div>
        <div style={`display:flex;font-size:44px;color:${colors.muted}`}>{tagline}</div>
      </div>
    </div>,
    1200,
    630,
  );

export const images: Routes = {
  "/icon.png": () => renderIcon(512),
  "/apple-icon.png": () => renderIcon(180),
  "/og/home.png": () => renderCard(fullName, siteDescription),
  ...Object.fromEntries(
    Object.entries(pages).map(([page, { title, description }]) => [
      `/og/${page}.png`,
      () => renderCard(title, description),
    ]),
  ),
};
