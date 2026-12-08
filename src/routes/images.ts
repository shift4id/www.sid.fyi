import { renderCard, renderMonogram } from "@/og/render";
import type { Routes } from "@/respond";
import { fullName, pages, siteDescription } from "@/site";

export const images: Routes = {
  "/icon.png": () => renderMonogram(512, 240),
  "/apple-icon.png": () => renderMonogram(180, 84),
  "/og/home.png": () => renderCard(fullName, siteDescription),
  ...Object.fromEntries(
    Object.entries(pages).map(([page, { title, description }]) => [
      `/og/${page}.png`,
      () => renderCard(title, description),
    ]),
  ),
};
