import { FilmStrip } from "@/components/gallery/film-strip";
import { ChapterOpener } from "@/components/opener";
import { photos } from "@/data/photos";
import { Layout } from "@/layout";
import { cdnUrl, pages } from "@/site";

export const gallery = () => (
  <Layout title={pages.gallery.title} description={pages.gallery.description} path="/gallery">
    <ChapterOpener page="gallery" />
    <FilmStrip baseUrl={`${cdnUrl}/photos`} photos={photos} />
  </Layout>
);
