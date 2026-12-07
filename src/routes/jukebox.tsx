import { ArtistCard, Sleeve } from "@/components/jukebox/entry";
import { Turntable } from "@/components/jukebox/turntable";
import { ChapterOpener } from "@/components/opener";
import { Section, Unavailable } from "@/components/section";
import { edgeCache, NO_STORE } from "@/data/cache";
import { getTopArtists, getTopSongs } from "@/data/spotify";
import { Layout } from "@/layout";
import { html } from "@/respond";
import { pages } from "@/site";

const chart = "grid gap-x-10 gap-y-4 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5";

export async function jukebox(): Promise<Response> {
  const [songs, artists] = await Promise.all([getTopSongs(), getTopArtists()]);

  const page = (
    <Layout title={pages.jukebox.title} description={pages.jukebox.description} path="/jukebox">
      <ChapterOpener page="jukebox" />
      <Turntable />
      <Section title="songs">
        {songs?.length ? (
          <ol class={chart}>
            {songs.map((song, i) => (
              <li>
                <Sleeve position={i + 1} song={song} />
              </li>
            ))}
          </ol>
        ) : (
          <Unavailable>the record crate is stuck.</Unavailable>
        )}
      </Section>
      <Section title="artists">
        {artists?.length ? (
          <ol class={chart}>
            {artists.map((artist, i) => (
              <li>
                <ArtistCard artist={artist} position={i + 1} />
              </li>
            ))}
          </ol>
        ) : (
          <Unavailable>spotify isn’t handing over the artists.</Unavailable>
        )}
      </Section>
    </Layout>
  );

  // A page missing a section is never cached, so the next visitor retries.
  return html(page, {
    cacheControl: songs?.length && artists?.length ? edgeCache(3600, 86_400) : NO_STORE,
  });
}
