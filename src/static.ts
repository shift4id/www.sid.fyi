import { html, type Routes } from "@/respond";
import { notFound, serverError } from "@/routes/errors";
import { manifest, robots, sitemap } from "@/routes/files";
import { gallery } from "@/routes/gallery";
import { home } from "@/routes/home";
import { images } from "@/routes/images";
import { specimens } from "@/routes/specimens";

export const routes: Routes = {
  "/": () => html(home()),
  "/specimens": () => html(specimens()),
  "/gallery": () => html(gallery()),
  "/404.html": () => html(notFound(), { status: 404 }),
  "/500.html": () => html(serverError(), { status: 500 }),
  "/manifest.webmanifest": manifest,
  "/robots.txt": robots,
  "/sitemap.xml": sitemap,
  ...images,
};
