"use client";

import { useEffect, useId, useState } from "react";
import { Rail } from "@/components/rail";
import { cloths } from "@/constants/cloths";
import type { Book } from "@/lib/notion";
import { cn } from "@/utils/cn";
import styles from "./book-row.module.css";

function hash(id: string): number {
  let h = 0;
  for (const char of id) h = (h * 31 + char.charCodeAt(0)) >>> 0;
  return h;
}

/** 14 a shelf: enough to overflow a wide screen, so the row doesn't jump on load. */
const placeholders = Array.from({ length: 28 }, (_, i) => `placeholder-${String(i)}`);

interface BookRowProps {
  books?: Book[];
}

function shelve<T>(items: T[]): [T[], T[]] {
  const half = Math.ceil(items.length / 2);
  return [items.slice(0, half), items.slice(half)];
}

function clothsFor(shelf: Book[]): string[] {
  const colors: string[] = [];
  for (const book of shelf) {
    let i = hash(book.id) % cloths.length;
    if (cloths[i] === colors.at(-1)) i = (i + 1) % cloths.length;
    colors.push(cloths[i]);
  }
  return colors;
}

interface BookObjectProps {
  book: Book;
  cloth: string;
  open: boolean;
  onToggle: (book: HTMLButtonElement) => void;
}

function BookObject({ book, cloth, open, onToggle }: BookObjectProps): React.ReactNode {
  const name = `${book.title} by ${book.author}`;
  const summary = useId();
  return (
    <button
      aria-describedby={summary}
      aria-expanded={open}
      aria-label={name}
      className={cn(
        styles.book,
        "relative block flex-none cursor-pointer snap-start text-left aria-expanded:z-10",
      )}
      data-book
      onClick={(event) => onToggle(event.currentTarget)}
      style={{ "--cloth": cloth } as React.CSSProperties}
      type="button"
    >
      <span className={styles.object}>
        <span className={cn(styles.page, "flex flex-col justify-center text-pretty italic")}>
          <span id={summary}>{book.summary}</span>
        </span>
        <span className={styles.lid}>
          <span
            className={cn(
              styles.cover,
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
                "line-clamp-4 font-sans font-medium text-balance",
                book.image && "sr-only",
              )}
            >
              {book.title}
            </span>
            <span className={cn(styles.author, "line-clamp-2 italic", book.image && "sr-only")}>
              {book.author}
            </span>
          </span>
          <span
            aria-hidden
            className={cn(styles.endpaper, "flex flex-col justify-center text-balance")}
          >
            <span className={cn(styles.heading, "font-sans")}>{book.title}</span>
            <span className="italic">{book.author}</span>
          </span>
        </span>
        <span
          aria-hidden
          className={cn(styles.spine, "flex items-center justify-center overflow-hidden py-4")}
        >
          <span className="max-h-full truncate font-sans">{book.title}</span>
        </span>
        <span aria-hidden className={styles.pages} />
      </span>
    </button>
  );
}

function Placeholder(): React.ReactNode {
  return (
    <span className={cn(styles.book, styles.loading, "relative block flex-none snap-start")}>
      <span className={styles.object}>
        <span className={styles.lid}>
          <span className={styles.cover} />
        </span>
        <span className={cn(styles.spine, "flex")} />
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
    ? shelve(books).map((shelf) => {
        const colors = clothsFor(shelf);
        return shelf.map((book, i) => (
          <BookObject
            key={book.id}
            book={book}
            cloth={colors[i]}
            onToggle={(el) => {
              // the cover opens leftward; shift the book so the spread stays on screen
              el.style.setProperty(
                "--shift",
                `${String(Math.max(0, el.offsetWidth + 8 - el.getBoundingClientRect().left))}px`,
              );
              setOpenId((id) => (id === book.id ? null : book.id));
            }}
            open={openId === book.id}
          />
        ));
      })
    : shelve(placeholders).map((shelf) => shelf.map((id) => <Placeholder key={id} />));

  return (
    <Rail busy={!books} className={cn(styles.row, "pt-6 pb-4")} label="Books">
      <div className={cn(styles.shelves, "flex flex-col")}>
        {shelves.map((shelf, i) => (
          <div key={i === 0 ? "top" : "bottom"} className={cn(styles.shelf, "relative flex w-max")}>
            {shelf}
          </div>
        ))}
      </div>
    </Rail>
  );
}
