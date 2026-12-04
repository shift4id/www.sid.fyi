import type { MetadataRoute } from "next";
import { clientEnv } from "@/constants/env";

type Route = [
  path: string,
  changeFrequency: "hourly" | "weekly" | "monthly" | "yearly",
  priority: number,
];

const routes: Route[] = [
  ["", "weekly", 1],
  ["/gallery", "monthly", 0.8],
  ["/jukebox", "hourly", 0.8],
  ["/library", "weekly", 0.8],
  ["/colors", "yearly", 0.5],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(([path, changeFrequency, priority]) => ({
    url: `${clientEnv.WEBSITE_URL}${path}`,
    changeFrequency,
    priority,
  }));
}
