import { Grooves } from "@/components/deck";
import type { Song } from "@/lib/spotify";
import { cn } from "@/utils/cn";
import { Entry } from "./entry";

interface SleeveProps {
  item?: Song;
  position: number;
}

export function Sleeve({ item: song, position }: SleeveProps): React.ReactNode {
  const art = song?.image ? { backgroundImage: `url(${song.image})` } : undefined;

  return (
    <Entry detail={song?.artist ?? null} href={song?.url} name={song?.name} position={position}>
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
    </Entry>
  );
}
