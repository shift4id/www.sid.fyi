import { Deck } from "@/components/deck";

export const Turntable = () => (
  <now-playing class="contents">
    <figure class="group relative flex items-center gap-6 sm:gap-10">
      <div class="relative w-36 shrink-0 sm:w-60">
        <Deck class="relative aspect-5/4" loading state="idle" />
      </div>
      <figcaption aria-live="polite" class="flex min-w-0 flex-col gap-1" />
      {/* oxlint-disable-next-line jsx-a11y/anchor-is-valid, jsx-a11y/anchor-has-content -- hidden until `now-playing` gives it a song to link to. */}
      <a class="absolute inset-0" hidden rel="noopener noreferrer" target="_blank" />
    </figure>
  </now-playing>
);
