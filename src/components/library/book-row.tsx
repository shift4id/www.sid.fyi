import { face, Pages, Spine, SpineBand } from "@/components/book";
import { Rail } from "@/components/rail";
import type { Book } from "@/data/notion";
import { cx } from "@/jsx/cx";

const Volume = ({ book }: { book: Book }) => (
  <button
    aria-describedby={`summary-${book.id}`}
    aria-expanded="false"
    aria-label={`${book.title} by ${book.author}`}
    class="book relative block flex-none cursor-pointer snap-start text-left focus-visible:outline-none aria-expanded:z-10"
    data-book
    type="button"
  >
    <span class="book-object ease-out-expo relative block size-full transition-transform duration-600 transform-3d motion-reduce:transition-none">
      <span
        class={cx(
          "book-page",
          face,
          "border-ink inset-x-0 flex flex-col justify-center border text-pretty italic",
        )}
      >
        <span id={`summary-${book.id}`}>{book.summary}</span>
      </span>
      <span class="book-lid ease-out-expo absolute inset-0 origin-left transition-transform duration-700 transform-3d motion-reduce:transition-none">
        <span
          class={cx(
            "book-cover",
            face,
            "border-ink text-foreground inset-x-0 border",
            book.image && "book-art",
            "flex flex-col justify-between text-left",
          )}
          style={book.image ? `--art:url("${book.image}")` : undefined}
        >
          <span
            class={cx("book-title line-clamp-4 font-medium text-balance", book.image && "sr-only")}
          >
            {book.title}
          </span>
          <span
            class={cx(
              "book-author border-ink line-clamp-2 border-t italic",
              book.image && "sr-only",
            )}
          >
            {book.author}
          </span>
        </span>
        <span
          aria-hidden="true"
          class={cx("book-endpaper", face, "border-ink inset-x-0 border border-r-0")}
        />
      </span>
      <Spine class="text-foreground flex items-center justify-center overflow-hidden pt-4 pb-12">
        <span class="book-label max-h-full truncate">{book.title}</span>
        <SpineBand />
      </Spine>
      <Pages />
    </span>
  </button>
);

export const BookRow = ({ books }: { books: Book[] }) => {
  const half = Math.ceil(books.length / 2);
  const shelves = [books.slice(0, half), books.slice(half)];

  return (
    <book-row class="contents">
      <Rail class="book-rail pb-4" label="Books">
        <div class="shelves flex flex-col">
          {shelves.map((shelf) => (
            <div class="shelf after:border-ink after:bg-background relative flex w-max px-3 pb-5 after:absolute after:inset-x-0 after:bottom-0 after:h-5 after:-translate-y-px after:border">
              {shelf.map((book) => (
                <Volume book={book} />
              ))}
            </div>
          ))}
        </div>
      </Rail>
    </book-row>
  );
};
