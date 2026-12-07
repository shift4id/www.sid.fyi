import { cx } from "@/jsx/cx";
import type { Child } from "@/jsx/jsx-runtime";

/** One face of a drawn 3D book. Sizes come from `objects.css`. */
export const face = "absolute top-0 h-full backface-hidden";

export const Spine = ({ class: className, children }: { class?: string; children?: Child }) => (
  <span
    aria-hidden="true"
    class={cx("book-spine", face, "border-ink bg-background left-0 origin-left border", className)}
  >
    {children}
  </span>
);

export const SpineBand = () => (
  <span class="bg-highlight border-ink absolute inset-x-0 bottom-1/20 h-1/10 border-y" />
);

export const Pages = () => (
  <span
    aria-hidden="true"
    class={cx("book-pages", face, "border-ink right-0 origin-right border-y")}
  />
);
