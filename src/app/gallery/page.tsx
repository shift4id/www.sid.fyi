import type { Metadata } from "next";
import { ChapterOpener } from "@/components/chapter-opener";
import { Page } from "@/components/page";
import { clientEnv } from "@/constants/env";
import { photos } from "@/constants/photos";
import { chapterMetadata } from "@/utils/metadata";
import { FilmStrip } from "./components/film-strip";

export const metadata: Metadata = chapterMetadata("gallery");

export default function Gallery(): React.ReactNode {
  return (
    <Page>
      <ChapterOpener page="gallery" />
      <FilmStrip baseUrl={`${clientEnv.CDN_URL}/photos`} photos={photos} />
    </Page>
  );
}
