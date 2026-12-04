import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import { Suspense } from "react";
import { ChapterOpener } from "@/components/chapter-opener";
import { Page } from "@/components/page";
import { Section } from "@/components/section";
import { Unavailable } from "@/components/unavailable";
import { getTopArtists, getTopSongs } from "@/lib/spotify";
import { chapterMetadata } from "@/utils/metadata";
import { ArtistCard } from "./components/artist-card";
import { Sleeve } from "./components/sleeve";
import { Turntable } from "./components/turntable";

type Row<T> = (props: { item?: T; position: number }) => React.ReactNode;

const placeholders = Array.from<undefined>({ length: 10 });

interface ChartProps<T> {
  Row: Row<T>;
  items?: (T | undefined)[];
}

function Chart<T extends { id: string }>({
  Row,
  items = placeholders,
}: ChartProps<T>): React.ReactNode {
  return (
    <ol className="grid gap-x-10 gap-y-4 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5">
      {items.map((item, i) => (
        <li key={item?.id ?? String(i)}>
          <Row item={item} position={i + 1} />
        </li>
      ))}
    </ol>
  );
}

type TopProps<T> = React.PropsWithChildren<{
  title: string;
  Row: Row<T>;
  load: () => Promise<T[]>;
}>;

async function Loaded<T extends { id: string }>({
  title,
  Row,
  load,
  children,
}: TopProps<T>): Promise<React.ReactNode> {
  const items = await load().catch((err: unknown) => {
    unstable_rethrow(err);
    console.error(`top ${title} failed`, err);
    return [];
  });
  if (items.length === 0) return <Unavailable>{children}</Unavailable>;
  return <Chart items={items} Row={Row} />;
}

function Top<T extends { id: string }>(props: TopProps<T>): React.ReactNode {
  return (
    <Section title={props.title}>
      <Suspense fallback={<Chart Row={props.Row} />}>
        <Loaded {...props} />
      </Suspense>
    </Section>
  );
}

export const metadata: Metadata = chapterMetadata("jukebox");
export const revalidate = 3600;

export default function Jukebox(): React.ReactNode {
  return (
    <Page>
      <ChapterOpener page="jukebox" />
      <Turntable />
      <Top load={getTopSongs} Row={Sleeve} title="songs">
        the record crate is stuck.
      </Top>
      <Top load={getTopArtists} Row={ArtistCard} title="artists">
        spotify isn’t handing over the artists.
      </Top>
    </Page>
  );
}
