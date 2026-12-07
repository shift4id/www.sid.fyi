import { Grooves } from "@/components/grooves";
import type { Profile, Song } from "@/data/spotify";
import type { Child } from "@/jsx/jsx-runtime";

interface Props {
  position: number;
  href: string;
  name: string;
  detail?: string;
  children?: Child;
}

const Entry = ({ position, href, name, detail, children }: Props) => (
  <a
    class="group flex items-center gap-5 focus-visible:outline-none"
    href={href}
    rel="noopener noreferrer"
    target="_blank"
  >
    {children}
    <span class="flex min-w-0 flex-col">
      <span class="text-muted text-meta tabular-nums">{position}</span>
      <span class="group-hover:text-accent group-focus-visible:text-accent truncate leading-tight transition">
        {name}
      </span>
      {detail !== undefined && <span class="text-muted text-small truncate italic">{detail}</span>}
    </span>
  </a>
);

const art = (image: string | undefined) => (image ? `background-image:url(${image})` : undefined);

export const Sleeve = ({ song, position }: { song: Song; position: number }) => (
  <Entry detail={song.artist} href={song.url} name={song.name} position={position}>
    <span class="relative size-16 shrink-0">
      <span
        aria-hidden="true"
        class="border-ink bg-background ease-slide absolute inset-1/20 rounded-full border transition-transform duration-500 group-hover:translate-x-1/4 group-hover:rotate-70 group-focus-visible:translate-x-1/4 group-focus-visible:rotate-70"
      >
        <Grooves count={5} />
        <span
          class="border-ink bg-highlight absolute inset-7/20 rounded-full border bg-cover bg-center"
          style={art(song.image)}
        />
      </span>
      <span
        class="border-ink bg-background absolute inset-0 border bg-cover bg-center"
        style={art(song.image)}
      />
    </span>
  </Entry>
);

export const ArtistCard = ({ artist, position }: { artist: Profile; position: number }) => (
  <Entry href={artist.url} name={artist.name} position={position}>
    <span
      class="border-ink bg-background ease-slide size-16 shrink-0 border bg-cover bg-center transition-transform duration-500 group-hover:-rotate-3 group-focus-visible:-rotate-3"
      style={art(artist.image)}
    />
  </Entry>
);
