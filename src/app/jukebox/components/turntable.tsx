"use client";

import { Deck } from "@/components/deck";
import { Link } from "@/components/link";
import { useNowPlaying } from "@/lib/now-playing";

export function Turntable(): React.ReactNode {
  const song = useNowPlaying();
  const playing = Boolean(song);
  const loading = song === undefined;

  return (
    <figure className="flex items-center gap-6 sm:gap-10">
      <div className="relative w-36 shrink-0 sm:w-60">
        <Deck
          className="relative aspect-5/4"
          image={song?.image}
          loading={loading}
          state={playing ? "playing" : "idle"}
        />
        {song ? (
          <Link
            aria-label={`${song.name} by ${song.artist} on Spotify`}
            className="absolute inset-0"
            href={song.url}
            target="_blank"
          />
        ) : null}
      </div>
      <figcaption aria-live="polite" className="flex min-w-0 flex-col gap-1">
        {song ? (
          <>
            <span className="text-muted mb-1 text-sm italic">now playing</span>
            <span className="text-lg leading-tight text-balance">{song.name}</span>
            <span className="text-muted text-base italic">{song.artist}</span>
          </>
        ) : song === null ? (
          <span className="text-muted text-base italic">nothing on the platter right now</span>
        ) : null}
      </figcaption>
    </figure>
  );
}
