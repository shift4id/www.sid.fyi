import { Link } from "@/components/link";
import type { Profile } from "@/lib/spotify";
import { cn } from "@/utils/cn";

interface ArtistCardProps {
  artist?: Profile;
  position: number;
}

export function ArtistCard({ artist, position }: ArtistCardProps): React.ReactNode {
  const body = (
    <>
      <span
        className={cn(
          "border-ink bg-background ease-slide size-16 shrink-0 border bg-cover bg-center transition-transform duration-500 group-hover:-rotate-3 group-focus-visible:-rotate-3",
          !artist && "animate-pulse motion-reduce:animate-none",
        )}
        style={artist?.image ? { backgroundImage: `url(${artist.image})` } : undefined}
      />
      <span className="flex min-w-0 flex-col">
        <span className="text-muted text-meta tabular-nums">{position}</span>
        <span className="group-hover:text-accent group-focus-visible:text-accent truncate leading-tight transition">
          {artist?.name ?? " "}
        </span>
      </span>
    </>
  );

  const className = "group flex items-center gap-5 focus-visible:outline-none";

  return artist ? (
    <Link className={className} href={artist.url} target="_blank">
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}
