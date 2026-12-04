import { Deck } from "@/components/deck";
import { Link } from "@/components/link";
import { photos } from "@/constants/photos";
import { cn } from "@/utils/cn";
import { pages } from "@/utils/metadata";
import styles from "./cabinet.module.css";

const blanks = photos.slice(0, 4).map((p) => ({ id: p.id, ratio: p.w / p.h }));

function Turntable(): React.ReactNode {
  return <Deck className="absolute inset-0" state="hover" />;
}

function Film(): React.ReactNode {
  return (
    <span
      aria-hidden
      className={cn(
        styles.film,
        "border-ink bg-background absolute inset-0 overflow-hidden border",
      )}
    >
      <span className="ease-slide absolute inset-x-0 inset-y-1/5 flex gap-1 px-1.5 transition-transform duration-800 group-hover:-translate-x-3/10 group-focus-visible:-translate-x-3/10 motion-reduce:transition-none">
        <span className="border-ink bg-highlight h-full w-2 flex-none border" />
        {blanks.map(({ id, ratio }) => (
          <span
            key={id}
            className="border-ink bg-background relative h-full flex-none overflow-hidden border"
            style={{ aspectRatio: ratio }}
          />
        ))}
      </span>
    </span>
  );
}

const books = ["left", "right"];
const face = "absolute top-0 h-full backface-hidden";

function Shelf(): React.ReactNode {
  return (
    <span aria-hidden className="@container-size absolute inset-0 flex items-end justify-between">
      {books.map((book) => (
        <span key={book} className={cn(styles.book, "relative")}>
          <span
            className={cn(
              "ease-out-expo absolute inset-0 rotate-y-25 transition-transform duration-700 transform-3d group-hover:rotate-y-0 group-focus-visible:rotate-y-0 motion-reduce:transition-none",
              book === "right" && "group-hover:delay-75 group-focus-visible:delay-75",
            )}
          >
            <span className={cn(styles.cover, face, "border-ink inset-x-0 border")} />
            <span
              className={cn(
                styles.spine,
                face,
                "border-ink bg-background left-0 origin-left border",
              )}
            >
              <span className="bg-highlight border-ink absolute inset-x-0 bottom-1/20 h-1/10 border-y" />
            </span>
            <span className={cn(styles.pages, face, "border-ink right-0 origin-right border-y")} />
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
            className="group flex flex-col gap-4 focus-visible:outline-none"
            href={`/${page}`}
          >
            <span className="relative block aspect-5/4">
              <Object />
            </span>
            <span className="group-hover:text-accent group-focus-visible:text-accent text-small flex items-center gap-1 italic transition-colors">
              {page}
              <span
                aria-hidden
                className="not-italic transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
              >
                &rarr;
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
