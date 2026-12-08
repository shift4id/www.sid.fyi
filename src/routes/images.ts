import { renderCard, renderIcon } from "@/og/render";
import type { Routes } from "@/respond";
import { fullName, pages, siteDescription } from "@/site";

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
