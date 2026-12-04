"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";

type RailProps = React.PropsWithChildren<{
  label: string;
  className?: string;
  busy?: boolean;
}>;

const arrow =
  "text-foreground hover:enabled:text-accent focus-visible:text-accent grid size-8 cursor-pointer place-items-center rounded-full transition-colors duration-200 disabled:cursor-default disabled:opacity-30 pointer-coarse:size-11 focus-visible:outline-none";

export function Rail({ label, className, busy = false, children }: RailProps): React.ReactNode {
  const ref = useRef<HTMLElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = (): void => {
      setAtStart(el.scrollLeft <= 1);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
    };

    if (busy) el.scrollLeft = 0;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [busy]);

  const page = (direction: 1 | -1): void => {
    const el = ref.current;
    if (!el) return;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: smooth ? "smooth" : "auto" });
  };

  const row = (
    <section
      ref={ref}
      aria-busy={busy}
      aria-label={label}
      className={cn(
        "-mx-gutter px-gutter scroll-px-gutter flex snap-x snap-mandatory scrollbar-none items-end overflow-x-auto overscroll-x-contain *:flex-none",
        busy && "touch-pan-y overflow-x-hidden",
        className,
      )}
    >
      {children}
    </section>
  );

  return (
    <div className="flex flex-col gap-3">
      {atStart && atEnd ? null : (
        <div className={cn("relative z-10 -my-1.5 flex justify-end gap-1", busy && "invisible")}>
          <button
            aria-label={`Scroll ${label.toLowerCase()} back`}
            className={arrow}
            disabled={busy || atStart}
            onClick={() => page(-1)}
            type="button"
          >
            &larr;
          </button>
          <button
            aria-label={`Scroll ${label.toLowerCase()} forward`}
            className={arrow}
            disabled={busy || atEnd}
            onClick={() => page(1)}
            type="button"
          >
            &rarr;
          </button>
        </div>
      )}

      {row}
    </div>
  );
}
