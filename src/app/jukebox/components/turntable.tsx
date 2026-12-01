"use client";

import { Link } from "@/components/link";
import { useNowPlaying } from "@/lib/now-playing";
import { cn } from "@/utils/cn";

export function Turntable(): React.ReactNode {
  const song = useNowPlaying();
  const playing = Boolean(song);
  const loading = song === undefined;

  const deck = (
    <div className="bg-surface border-ink shadow-offset relative aspect-5/4 border">
      <div className="border-ink grooves-4 absolute top-1/2 left-1/10 aspect-square w-3/4 -translate-y-1/2 rounded-full border">
        <div
          className={cn(
            "absolute inset-1/20 rounded-full border border-transparent border-t-current border-l-current opacity-35",
            playing && "animate-spin-slow motion-reduce:animate-none",
          )}
        />
        <div
          className={cn(
            "border-ink absolute inset-7/20 overflow-hidden rounded-full border bg-cover bg-center transition-opacity",
            playing ? "bg-accent/60" : "bg-rule",
            loading && "opacity-30",
            playing && "animate-spin-slow motion-reduce:animate-none",
          )}
          style={song?.image ? { backgroundImage: `url(${song.image})` } : undefined}
        >
          <div className="bg-background border-ink absolute inset-9/20 rounded-full border" />
        </div>
      </div>

      <div
        aria-hidden
        className={cn(
          "text-ink-strong ease-slide absolute top-1/20 right-1/20 h-4/5 w-1/4 origin-[70%_10%] transition-transform duration-1000",
          playing ? "rotate-20" : "-rotate-10",
        )}
      >
        <svg
          className="size-full overflow-visible"
          fill="none"
          preserveAspectRatio="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.3}
          viewBox="0 0 100 300"
        >
          <circle className="fill-background" cx="70" cy="30" r="16" />
          <circle className="fill-background" cx="70" cy="30" r="6" />
          <path d="M70 30 L70 200 Q70 236 46 252" />
          <rect
            className="fill-background"
            height="34"
            rx="3"
            transform="rotate(28 42 265)"
            width="24"
            x="30"
            y="248"
          />
          <path d="M84 14 L94 4" />
        </svg>
      </div>

      <span className="bg-background border-ink absolute bottom-1/20 left-1/20 size-4 rounded-full border sm:size-6">
        <span
          className={cn(
            "bg-foreground absolute top-0.5 left-1/2 h-1.5 w-px origin-bottom transition-transform duration-500 sm:top-1 sm:h-2",
            playing && "rotate-90",
          )}
        />
      </span>
      <span className="bg-background border-ink absolute -bottom-2.75 left-1/10 h-2.5 w-1/10 border border-t-0" />
      <span className="bg-background border-ink absolute right-1/10 -bottom-2.75 h-2.5 w-1/10 border border-t-0" />
    </div>
  );

  return (
    <figure className="flex items-center gap-6 sm:gap-10">
      {/* the link sits over the deck instead of wrapping it, so the deck stays mounted and the arm
          can swing in */}
      <div className="relative w-36 shrink-0 sm:w-60">
        {deck}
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
            <span className="font-sans text-lg leading-tight text-balance">{song.name}</span>
            <span className="text-muted text-base italic">{song.artist}</span>
          </>
        ) : song === null ? (
          <span className="text-muted text-base italic">nothing on the platter right now</span>
        ) : null}
      </figcaption>
    </figure>
  );
}
