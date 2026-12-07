import { renderCard, renderMonogram } from "@/og/render";
import type { Routes } from "@/respond";
import { fullName, pages, siteDescription } from "@/site";

/** The icons, and one share image per page: `/og/home.png`, `/og/library.png`, and so on. */
export const images: Routes = {
  "/icon.png": () => renderMonogram(512, 240),
  "/apple-icon.png": () => renderMonogram(180, 84),
  "/og/home.png": () => renderCard(fullName.toLowerCase(), siteDescription.toLowerCase()),
  ...Object.fromEntries(
    Object.entries(pages).map(([page, { title, tagline }]) => [
      `/og/${page}.png`,
      () => renderCard(title.toLowerCase(), tagline),
    ]),
  ),
};
