import { cx } from "@/jsx/cx";
import type { Child } from "@/jsx/jsx-runtime";

const arrow =
  "text-foreground hover:enabled:text-accent focus-visible:text-accent grid size-8 cursor-pointer place-items-center rounded-full transition-colors duration-200 disabled:cursor-default disabled:opacity-30 pointer-coarse:size-11 focus-visible:outline-none";

export const Rail = ({
  label,
  class: className,
  children,
}: {
  label: string;
  class?: string;
  children?: Child;
}) => (
  <scroll-rail class="flex flex-col gap-3">
    <div class="relative z-10 -my-1.5 flex justify-end gap-1" data-arrows>
      <button
        aria-label={`Scroll ${label.toLowerCase()} back`}
        class={arrow}
        data-page="-1"
        disabled
        type="button"
      >
        &larr;
      </button>
      <button
        aria-label={`Scroll ${label.toLowerCase()} forward`}
        class={arrow}
        data-page="1"
        type="button"
      >
        &rarr;
      </button>
    </div>

    <section
      aria-label={label}
      class={cx(
        "-mx-gutter px-gutter scroll-px-gutter flex snap-x snap-mandatory scrollbar-none items-end overflow-x-auto overscroll-x-contain *:flex-none",
        className,
      )}
    >
      {children}
    </section>
  </scroll-rail>
);
