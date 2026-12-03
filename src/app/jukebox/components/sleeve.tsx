import { Grooves } from "@/components/deck";
import { Link } from "@/components/link";
import type { Song } from "@/lib/spotify";
import { cn } from "@/utils/cn";

interface SleeveProps {
  song?: Song;
  position: number;
}

export function Sleeve({ song, position }: SleeveProps): React.ReactNode {
  const art = song?.image ? { backgroundImage: `url(${song.image})` } : undefined;

  const body = (
    <>
      <span className="relative size-16 shrink-0">
        <span
          aria-hidden
          className="border-ink bg-background ease-slide absolute inset-1/20 rounded-full border transition-transform duration-500 group-hover:translate-x-1/4 group-hover:rotate-70 group-focus-visible:translate-x-1/4 group-focus-visible:rotate-70"
        >
          <Grooves count={5} />
          <span
            className="border-ink bg-highlight absolute inset-7/20 rounded-full border bg-cover bg-center"
            style={art}
          />
        </span>
        <span
          className={cn(
            "border-ink bg-background absolute inset-0 border bg-cover bg-center",
            !song && "animate-pulse motion-reduce:animate-none",
          )}
          style={art}
        />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-muted text-meta tabular-nums">{position}</span>
        <span className="group-hover:text-accent group-focus-visible:text-accent truncate leading-tight transition">
          {song?.name ?? " "}
        </span>
        <span className="text-muted text-small truncate italic">{song?.artist ?? " "}</span>
      </span>
    </>
  );

  const className = "group flex items-center gap-5 focus-visible:outline-none";

  return song ? (
    <Link className={className} href={song.url} target="_blank">
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}
