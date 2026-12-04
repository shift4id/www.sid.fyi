"use client";

import { useEffect, useId, useState } from "react";
import { face, Pages, Spine, SpineBand } from "@/components/book";
import { Rail } from "@/components/rail";
import type { Book } from "@/lib/notion";
import { cn } from "@/utils/cn";
import { halve } from "@/utils/halve";
import { scrollBehavior } from "@/utils/motion";
import styles from "./book-row.module.css";

const placeholders = Array.from({ length: 28 }, (_, i) => `placeholder-${String(i)}`);

interface BookRowProps {
  books?: Book[];
}

const object =
  "ease-out-expo relative block size-full transition-transform duration-600 transform-3d motion-reduce:transition-none";
const lid =
  "ease-out-expo absolute inset-0 origin-left transition-transform duration-700 transform-3d motion-reduce:transition-none";
const cover = cn(face, "border-ink text-foreground inset-x-0 border");

interface BookObjectProps {
  book: Book;
  open: boolean;
  onToggle: (book: HTMLButtonElement) => void;
}

function BookObject({ book, open, onToggle }: BookObjectProps): React.ReactNode {
  const name = `${book.title} by ${book.author}`;
  const summary = useId();
  return (
    <button
      aria-describedby={summary}
      aria-expanded={open}
      aria-label={name}
      className={cn(
        styles.book,
        "relative block flex-none cursor-pointer snap-start text-left focus-visible:outline-none aria-expanded:z-10",
      )}
      data-book
      onClick={(event) => onToggle(event.currentTarget)}
      type="button"
    >
      <span className={cn(styles.object, object)}>
        <span
          className={cn(
            styles.page,
            face,
            "border-ink inset-x-0 flex flex-col justify-center border text-pretty italic",
          )}
        >
          <span id={summary}>{book.summary}</span>
        </span>
        <span className={cn(styles.lid, lid)}>
          <span
            className={cn(
              styles.cover,
              cover,
              book.image && styles.art,
              "flex flex-col justify-between text-left",
            )}
            style={
              book.image ? ({ "--art": `url("${book.image}")` } as React.CSSProperties) : undefined
            }
          >
            <span
              className={cn(
                styles.title,
                "line-clamp-4 font-medium text-balance",
                book.image && "sr-only",
              )}
            >
              {book.title}
            </span>
            <span
              className={cn(
                styles.author,
                "border-ink line-clamp-2 border-t italic",
                book.image && "sr-only",
              )}
            >
              {book.author}
            </span>
          </span>
          <span
            aria-hidden
            className={cn(styles.endpaper, face, "border-ink inset-x-0 border border-r-0")}
          />
        </span>
        <Spine className="text-foreground flex items-center justify-center overflow-hidden pt-4 pb-12">
          <span className={cn(styles.label, "max-h-full truncate")}>{book.title}</span>
          <SpineBand />
        </Spine>
        <Pages />
      </span>
    </button>
  );
}

function Placeholder(): React.ReactNode {
  const pulse = "animate-pulse motion-reduce:animate-none";
  return (
    <span className={cn(styles.book, "relative block flex-none snap-start")}>
      <span className={cn(styles.object, object)}>
        <span className={cn(styles.lid, lid)}>
          <span className={cn(styles.cover, cover, pulse)} />
        </span>
        <Spine className={pulse} />
      </span>
    </span>
  );
}

export function BookRow({ books }: BookRowProps): React.ReactNode {
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    if (!openId) return;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setOpenId(null);
    };
    const onPointer = (event: PointerEvent): void => {
      if (!(event.target as Element).closest("[data-book]")) setOpenId(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openId]);

  const shelves = books
    ? halve(books).map((shelf) =>
        shelf.map((book) => (
          <BookObject
            key={book.id}
            book={book}
            onToggle={(el) => {
              if (openId !== book.id)
                el.scrollIntoView({
                  behavior: scrollBehavior(),
                  block: "nearest",
                  inline: "nearest",
                });
              setOpenId((id) => (id === book.id ? null : book.id));
            }}
            open={openId === book.id}
          />
        )),
      )
    : halve(placeholders).map((shelf) => shelf.map((id) => <Placeholder key={id} />));

  return (
    <Rail busy={!books} className={cn(styles.row, "pb-4")} label="Books">
      <div className={cn(styles.shelves, "flex flex-col")}>
        {shelves.map((shelf, i) => (
          <div
            key={i === 0 ? "top" : "bottom"}
            className={cn(
              styles.shelf,
              "after:border-ink after:bg-background relative flex w-max px-3 pb-5 after:absolute after:inset-x-0 after:bottom-0 after:h-5 after:-translate-y-px after:border",
            )}
          >
            {shelf}
          </div>
        ))}
      </div>
    </Rail>
  );
}
