import { Rail } from "@/components/rail";
import type { Photo } from "@/data/photos";
import { cx } from "@/jsx/cx";

/** Frames that load right away; the rest wait until they are scrolled near. */
const FIRST_SCREEN = 6;

const control = "link-quiet cursor-pointer px-1 py-2.5 pointer-coarse:py-3.5";

export const FilmStrip = ({ photos, baseUrl }: { photos: Photo[]; baseUrl: string }) => {
  const count = photos.length;
  const half = Math.ceil(count / 2);
  const numbered = photos.map((photo, i) => ({ photo, n: i + 1 }));
  const strips = [numbered.slice(0, half), numbered.slice(half)];

  return (
    <film-strip class="contents" data-count={count}>
      <Rail class="film-reel" label="photos">
        <div class="flex flex-col gap-4">
          {strips.map((strip) => (
            <div class="film-strip sprockets border-ink bg-background flex w-max items-start gap-2 border px-2 pt-7 pb-6">
              <span
                aria-hidden="true"
                class="border-ink bg-highlight h-(--frame-h) w-4 flex-none snap-start border"
              />
              {strip.map(({ photo, n }, i) => (
                <figure class="flex-none snap-start">
                  <button
                    aria-label={`enlarge photo ${String(n)} of ${String(count)}`}
                    class="border-ink bg-background relative block h-(--frame-h) cursor-zoom-in overflow-hidden border"
                    data-frame={n - 1}
                    data-ratio={photo.w / photo.h}
                    style={`aspect-ratio:${String(photo.w / photo.h)}`}
                    type="button"
                  >
                    <img
                      alt={photo.alt ?? ""}
                      class="ease-out-expo absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-400 data-loaded:opacity-100 motion-reduce:transition-none"
                      decoding="async"
                      loading={i < FIRST_SCREEN ? "eager" : "lazy"}
                      src={`${baseUrl}/${String(photo.id)}.jpeg`}
                    />
                  </button>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </Rail>

      <dialog
        aria-label={`photo 1 of ${String(count)}`}
        class="ease-out-expo backdrop:ease-out-expo backdrop:bg-background/95 m-0 hidden h-dvh max-h-none w-screen max-w-none touch-pan-y flex-col items-center gap-5 border-0 bg-transparent px-4 py-6 opacity-0 transition-all transition-discrete duration-250 backdrop:opacity-0 backdrop:transition-all backdrop:transition-discrete backdrop:duration-250 open:flex open:opacity-100 open:backdrop:opacity-100 motion-reduce:transition-none motion-reduce:backdrop:transition-none starting:open:opacity-0 starting:open:backdrop:opacity-0"
      >
        <figure class="film-print my-auto min-h-0">
          <div class="film-enlarged relative aspect-(--ratio) w-full" data-print />
        </figure>
        <div class="text-meta flex items-center gap-5">
          <button class={control} data-turn="-1" type="button">
            &larr; prev
          </button>
          <span aria-live="polite" class="film-count text-muted text-center tabular-nums">
            <span aria-hidden="true" data-count>
              1 / {count}
            </span>
            <span class="sr-only" data-count-label>
              photo 1 of {count}
            </span>
          </span>
          <button class={control} data-turn="1" type="button">
            next &rarr;
          </button>
          <button autofocus class={cx(control, "ml-3")} data-close type="button">
            close
          </button>
        </div>
      </dialog>
    </film-strip>
  );
};
