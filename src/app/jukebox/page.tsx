import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import { Suspense } from "react";
import { ChapterOpener } from "@/components/chapter-opener";
import { Page } from "@/components/page";
import { Section } from "@/components/section";
import { Unavailable } from "@/components/unavailable";
import { getTopArtists, getTopSongs, type Profile, type Song } from "@/lib/spotify";
import { pageMetadata, pages } from "@/utils/metadata";
import { ArtistCard } from "./components/artist-card";
import { Sleeve } from "./components/sleeve";
import { Turntable } from "./components/turntable";

function Songs({ songs }: { songs: (Song | undefined)[] }): React.ReactNode {
  return (
    <ol className="grid gap-x-10 gap-y-4 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5">
      {songs.map((song, i) => (
        <li key={song?.id ?? String(i)}>
          <Sleeve position={i + 1} song={song} />
        </li>
      ))}
    </ol>
  );
}

const placeholderSongs = Array.from<undefined>({ length: 10 });

async function TopSongs(): Promise<React.ReactNode> {
  const songs = await getTopSongs().catch((err: unknown) => {
    unstable_rethrow(err);
    console.error("top songs failed", err);
    return [];
  });
  if (songs.length === 0) return <Unavailable>the record crate is stuck.</Unavailable>;
  return <Songs songs={songs} />;
}

function Artists({ artists }: { artists: (Profile | undefined)[] }): React.ReactNode {
  return (
    <ol className="grid gap-x-10 gap-y-4 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5">
      {artists.map((artist, i) => (
        <li key={artist?.id ?? String(i)}>
          <ArtistCard artist={artist} position={i + 1} />
        </li>
      ))}
    </ol>
  );
}

const placeholderArtists = Array.from<undefined>({ length: 10 });

async function TopArtists(): Promise<React.ReactNode> {
  const artists = await getTopArtists().catch((err: unknown) => {
    unstable_rethrow(err);
    console.error("top artists failed", err);
    return [];
  });
  if (artists.length === 0)
    return <Unavailable>spotify isn’t handing over the artists.</Unavailable>;
  return <Artists artists={artists} />;
}

export const metadata: Metadata = pageMetadata({ ...pages.jukebox, path: "/jukebox" });
export const revalidate = 3600;

export default function Jukebox(): React.ReactNode {
  return (
    <Page>
      <ChapterOpener page="jukebox" />
      <Turntable />
      <Section title="songs">
        <Suspense fallback={<Songs songs={placeholderSongs} />}>
          <TopSongs />
        </Suspense>
      </Section>
      <Section title="artists">
        <Suspense fallback={<Artists artists={placeholderArtists} />}>
          <TopArtists />
        </Suspense>
      </Section>
    </Page>
  );
}
