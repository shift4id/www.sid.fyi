import { FilmStrip } from "@/components/film-strip";
import { Layout } from "@/components/layout";
import { ChapterOpener } from "@/components/opener";
import { photos } from "@/data/photos";
import { cdnUrl, pages } from "@/site";

export const gallery = () => (
  <Layout title={pages.gallery.title} description={pages.gallery.description} path="/gallery">
    <ChapterOpener page="gallery" />
    <FilmStrip baseUrl={`${cdnUrl}/photos`} photos={photos} />
  </Layout>
);
