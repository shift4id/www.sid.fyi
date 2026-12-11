import { readFile } from "node:fs/promises";
import { Renderer } from "@takumi-rs/core";
import type { Html } from "@/jsx/jsx-runtime";
import type { Routes } from "@/respond";
import { colors, fullName, pages, siteDescription } from "@/site";

const renderer = readFile(
  "node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2",
).then(async (data) => {
  const takumi = new Renderer();
  await takumi.registerFont({ name: "Newsreader", data });
  return takumi;
});

const base = `display:flex;width:100%;height:100%;font-family:Newsreader;font-variation-settings:'opsz' 72;color:${colors.foreground};line-height:1`;

async function png(page: Html, width: number, height: number): Promise<Response> {
  const image = await (await renderer).render(page.value, { width, height, format: "png" });
  return new Response(image, { headers: { "Content-Type": "image/png" } });
}

const heart = [
  "................",
  "................",
  "................",
  "...####..####...",
  "..#++++##++++#..",
  ".#++++++++++++#.",
  ".#++++++++++++#.",
  ".#++++++++++++#.",
  "..#++++++++++#..",
  "...#++++++++#...",
  "....#++++++#....",
  ".....#++++#.....",
  "......#++#......",
  ".......##.......",
  "................",
  "................",
];

const pixel: Record<string, string> = { "#": colors.foreground, "+": colors.highlight };

const renderIcon = (size: number, opaque: boolean): Promise<Response> =>
  png(
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shape-rendering="crispEdges"
    >
      {opaque && <rect width="16" height="16" fill={colors.background} />}
      {heart.flatMap((row, y) =>
        row
          .split("")
          .map((cell, x) =>
            cell in pixel ? <rect x={x} y={y} width="1" height="1" fill={pixel[cell]} /> : null,
          ),
      )}
    </svg>,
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
        <div style="display:flex">{title === fullName ? "" : fullName}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:28px">
        <div style="display:flex;flex-direction:column;align-items:flex-start;margin-left:-8px">
          {title.split(" ").map((line) => (
            <div
              style={`display:flex;padding:0 8px;font-size:132px;letter-spacing:-0.02em;background:${colors.highlight}`}
            >
              {line}
            </div>
          ))}
        </div>
        <div style={`display:flex;font-size:44px;color:${colors.muted}`}>{tagline}</div>
      </div>
    </div>,
    1200,
    630,
  );

export const images: Routes = {
  "/icon.png": () => renderIcon(512, false),
  "/apple-icon.png": () => renderIcon(180, true),
  "/og/home.png": () => renderCard(fullName, siteDescription),
  ...Object.fromEntries(
    Object.entries(pages).map(([page, { title, description }]) => [
      `/og/${page}.png`,
      () => renderCard(title, description),
    ]),
  ),
};
