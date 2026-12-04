import type { Profile } from "@/lib/spotify";
import { cn } from "@/utils/cn";
import { Entry } from "./entry";

interface ArtistCardProps {
  item?: Profile;
  position: number;
}

export function ArtistCard({ item: artist, position }: ArtistCardProps): React.ReactNode {
  return (
    <Entry href={artist?.url} name={artist?.name} position={position}>
      <span
        className={cn(
          "border-ink bg-background ease-slide size-16 shrink-0 border bg-cover bg-center transition-transform duration-500 group-hover:-rotate-3 group-focus-visible:-rotate-3",
          !artist && "animate-pulse motion-reduce:animate-none",
        )}
        style={artist?.image ? { backgroundImage: `url(${artist.image})` } : undefined}
      />
    </Entry>
  );
}
