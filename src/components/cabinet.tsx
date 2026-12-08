import { photos } from "@/data/photos";
import { cx } from "@/jsx/cx";
import { pages } from "@/site";
import { face, Pages, Spine, SpineBand } from "./book";
import { Deck } from "./deck";

const chapters = ["jukebox", "gallery", "library"] as const;
const blanks = photos.slice(0, 4).map((p) => p.w / p.h);
const books = ["left", "right"] as const;

const Film = () => (
  <span
    aria-hidden="true"
    class="cabinet-film sprockets border-ink bg-background absolute inset-0 overflow-hidden border"
  >
    <span class="ease-slide absolute inset-x-0 inset-y-1/5 flex gap-1 px-1.5 transition-transform duration-800 group-hover:-translate-x-3/10 group-focus-visible:-translate-x-3/10 motion-reduce:transition-none">
      <span class="border-ink bg-highlight h-full w-2 flex-none border" />
      {blanks.map((ratio) => (
        <span
          class="border-ink bg-background relative h-full flex-none overflow-hidden border"
          style={`aspect-ratio:${String(ratio)}`}
        />
      ))}
    </span>
  </span>
);

const Books = () => (
  <span aria-hidden="true" class="@container-size absolute inset-0 flex items-end justify-between">
    {books.map((book) => (
      <span class="cabinet-book relative">
        <span
          class={cx(
            "ease-out-expo absolute inset-0 rotate-y-25 transition-transform duration-700 transform-3d group-hover:rotate-y-0 group-focus-visible:rotate-y-0 motion-reduce:transition-none",
            book === "right" && "group-hover:delay-75 group-focus-visible:delay-75",
          )}
        >
          <span class={cx("cabinet-cover", face, "border-ink inset-x-0 border")} />
          <Spine>
            <SpineBand />
          </Spine>
          <Pages />
        </span>
      </span>
    ))}
  </span>
);

export const Cabinet = ({
  class: className = "grid grid-cols-3 gap-4 md:grid-cols-1 md:gap-7",
}: {
  class?: string;
}) => (
  <ul aria-label="chapters" class={className}>
    {chapters.map((page) => (
      <li>
        <a
          aria-label={`${pages[page].title}: ${pages[page].description}`}
          class="group flex flex-col gap-4 focus-visible:outline-none"
          href={`/${page}`}
          rel="noopener noreferrer"
        >
          <span class="relative block aspect-5/4">
            {page === "jukebox" && <Deck class="absolute inset-0" state="hover" />}
            {page === "gallery" && <Film />}
            {page === "library" && <Books />}
          </span>
          <span class="group-hover:text-accent group-focus-visible:text-accent text-small flex items-center gap-1 italic transition">
            {page}
            <span
              aria-hidden="true"
              class="not-italic transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
            >
              &rarr;
            </span>
          </span>
        </a>
      </li>
    ))}
  </ul>
);
