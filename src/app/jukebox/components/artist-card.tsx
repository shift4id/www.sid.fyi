import { Link } from "@/components/link";
import type { Profile } from "@/lib/spotify";
import { cn } from "@/utils/cn";

interface ArtistCardProps {
  artist?: Profile;
  position: number;
}

const compact = new Intl.NumberFormat("en", { notation: "compact" });

export function ArtistCard({ artist, position }: ArtistCardProps): React.ReactNode {
  const body = (
    <>
      <span
        className={cn(
          "border-foreground bg-surface ease-slide size-16 shrink-0 border bg-cover bg-center transition-transform duration-500 group-hover:-rotate-3 group-focus-visible:-rotate-3",
          !artist && "animate-pulse",
        )}
        style={artist?.image ? { backgroundImage: `url(${artist.image})` } : undefined}
      />
      <span className="flex min-w-0 flex-col">
        <span className="text-muted text-xs tabular-nums">{position}</span>
        <span className="group-hover:text-accent group-focus-visible:text-accent truncate font-sans leading-tight transition">
          {artist?.name ?? " "}
        </span>
        <span className="text-muted truncate text-sm italic">
          {artist ? `${compact.format(artist.followers)} followers` : " "}
        </span>
      </span>
    </>
  );

  const className = "group flex items-center gap-5";

  return artist ? (
    <Link className={className} href={artist.url} target="_blank">
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}
