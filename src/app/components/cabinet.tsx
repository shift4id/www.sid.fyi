import { Link } from "@/components/link";
import { cloths } from "@/constants/cloths";
import { photos } from "@/constants/photos";
import { cn } from "@/utils/cn";
import { pages } from "@/utils/metadata";
import styles from "./cabinet.module.css";

const blanks = photos.slice(0, 4).map((p) => ({ id: p.id, ratio: p.w / p.h }));

function Turntable(): React.ReactNode {
  return (
    <span aria-hidden className="border-ink bg-surface absolute inset-0 border">
      <span className="border-ink grooves-3 motion-safe:group-hover:animate-spin-slow motion-safe:group-focus-visible:animate-spin-slow absolute top-1/2 left-1/10 aspect-square w-13/20 -translate-y-1/2 rounded-full border">
        <span className="border-ink bg-accent/60 after:bg-background absolute inset-7/20 rounded-full border after:absolute after:inset-2/5 after:rounded-full" />
      </span>
      <svg
        className="text-ink-strong ease-slide absolute top-1/10 right-1/20 aspect-1/3 w-1/5 origin-[70%_10%] -rotate-10 overflow-visible transition-transform duration-800 group-hover:rotate-15 group-focus-visible:rotate-15 motion-reduce:transition-none"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth={1.2}
        viewBox="0 0 20 60"
      >
        <circle className="fill-surface" cx="14" cy="6" r="4" />
        <path d="M14 6 L14 40 Q14 48 8 52" />
      </svg>
    </span>
  );
}

function Film(): React.ReactNode {
  return (
    <span aria-hidden className={cn(styles.film, "absolute inset-0 overflow-hidden")}>
      <span className="ease-slide absolute inset-x-0 inset-y-1/5 flex gap-1 px-1.5 transition-transform duration-800 group-hover:-translate-x-3/10 group-focus-visible:-translate-x-3/10 motion-reduce:transition-none">
        {blanks.map(({ id, ratio }) => (
          <span
            key={id}
            className={cn(styles.frame, "relative h-full flex-none overflow-hidden")}
            style={{ aspectRatio: ratio }}
          />
        ))}
      </span>
    </span>
  );
}

const books = [cloths[2], cloths[0]];

function Shelf(): React.ReactNode {
  return (
    <span
      aria-hidden
      className={cn(styles.shelf, "absolute inset-0 flex items-end justify-between pb-2.5")}
    >
      {books.map((cloth) => (
        <span
          key={cloth}
          className={styles.book}
          style={{ "--cloth": cloth } as React.CSSProperties}
        >
          <span className={styles.object}>
            <span className={styles.cover} />
            <span className={styles.bookSpine} />
            <span className={styles.pages} />
          </span>
        </span>
      ))}
    </span>
  );
}

const objects = [
  { page: "jukebox", Object: Turntable },
  { page: "gallery", Object: Film },
  { page: "library", Object: Shelf },
] as const;

interface CabinetProps {
  className?: string;
}

export function Cabinet({
  className = "grid grid-cols-3 gap-4 md:grid-cols-1 md:gap-7",
}: CabinetProps): React.ReactNode {
  return (
    <ul aria-label="Chapters" className={className}>
      {objects.map(({ page, Object }) => (
        <li key={page}>
          <Link
            aria-label={`${pages[page].title}: ${pages[page].description}`}
            className={cn(styles.door, "group flex flex-col gap-2")}
            href={`/${page}`}
          >
            <span className="relative block aspect-5/4">
              <Object />
            </span>
            <span className="text-muted group-hover:text-accent group-focus-visible:text-accent text-sm italic transition-colors">
              {page}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
