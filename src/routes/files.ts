import { colors, siteDescription, siteUrl } from "@/site";

export const manifest = (): Response =>
  new Response(
    JSON.stringify({
      name: "sid.fyi",
      short_name: "sid.fyi",
      description: siteDescription,
      categories: ["personal"],
      start_url: "/",
      background_color: colors.background,
      theme_color: colors.background,
    }),
    { headers: { "Content-Type": "application/manifest+json" } },
  );

export const robots = (): Response =>
  new Response(`User-Agent: *
Allow: /

Host: ${siteUrl}
Sitemap: ${siteUrl}/sitemap.xml
`);

type Entry = [
  path: string,
  changeFrequency: "hourly" | "weekly" | "monthly" | "yearly",
  priority: number,
];

const entries: Entry[] = [
  ["", "weekly", 1],
  ["/gallery", "monthly", 0.8],
  ["/jukebox", "hourly", 0.8],
  ["/library", "weekly", 0.8],
  ["/specimens", "yearly", 0.5],
];

export const sitemap = (): Response =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    ([path, changeFrequency, priority]) => `<url>
<loc>${siteUrl}${path}</loc>
<changefreq>${changeFrequency}</changefreq>
<priority>${String(priority)}</priority>
</url>`,
  )
  .join("\n")}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
