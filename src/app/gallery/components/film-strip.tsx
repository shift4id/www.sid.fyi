"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Rail } from "@/components/rail";
import type { Photo } from "@/constants/photos";
import { cn } from "@/utils/cn";
import styles from "./film-strip.module.css";

const FIRST_SCREEN = 6;

const markLoaded = (event: React.SyntheticEvent<HTMLImageElement>): void => {
  event.currentTarget.dataset.loaded = "true";
};
const markIfLoaded = (img: HTMLImageElement | null): void => {
  if (img?.complete && img.naturalWidth > 0) img.dataset.loaded = "true";
};

const control =
  "text-muted hover:text-accent focus-visible:text-accent cursor-pointer px-1 py-2.5 text-meta transition-colors pointer-coarse:py-3.5 focus-visible:outline-none";

interface FilmStripProps {
  photos: Photo[];
  baseUrl: string;
}

export function FilmStrip({ photos, baseUrl }: FilmStripProps): React.ReactNode {
  const src = (photo: Photo): string => `${baseUrl}/${String(photo.id)}.jpeg`;
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(0);
  const photo = photos[open];
  const numbered = photos.map((p, i) => ({ photo: p, n: i + 1 }));
  const half = Math.ceil(numbered.length / 2);
  const strips = [numbered.slice(0, half), numbered.slice(half)];

  const frames = useRef<(HTMLButtonElement | null)[]>([]);
  const current = useRef(0);
  useEffect(() => {
    current.current = open;
  }, [open]);

  const show = (i: number): void => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const step = (by: number): void => setOpen((i) => (i + by + photos.length) % photos.length);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === "ArrowLeft") setOpen((i) => (i - 1 + photos.length) % photos.length);
      if (event.key === "ArrowRight") setOpen((i) => (i + 1) % photos.length);
    };
    let startX: number | null = null;
    let swiped = false;
    const onDown = (event: PointerEvent): void => {
      startX = event.clientX;
      swiped = false;
    };
    const onUp = (event: PointerEvent): void => {
      if (startX === null) return;
      const dx = event.clientX - startX;
      startX = null;
      if (Math.abs(dx) < 48) return;
      swiped = true;
      setOpen((i) => (i + (dx < 0 ? 1 : -1) + photos.length) % photos.length);
    };
    const onClick = (event: MouseEvent): void => {
      if (swiped) return;
      if (event.target === el) el.close();
    };
    const onClose = (): void => frames.current[current.current]?.focus();
    el.addEventListener("keydown", onKey);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick);
      el.removeEventListener("close", onClose);
    };
  }, [photos.length]);

  return (
    <>
      <Rail className={styles.reel} label="Photos">
        <div className="flex flex-col gap-4">
          {strips.map((strip, s) => (
            <div
              key={s === 0 ? "top" : "bottom"}
              className={cn(
                styles.strip,
                "border-ink bg-background flex w-max items-start gap-2 border px-2 pt-7 pb-6",
              )}
            >
              <span
                aria-hidden
                className="border-ink bg-highlight h-(--frame-h) w-4 flex-none snap-start border"
              />
              {strip.map(({ photo: p, n }, i) => (
                <figure key={p.id} className="flex-none snap-start">
                  <button
                    aria-label={`Enlarge photo ${String(n)} of ${String(photos.length)}`}
                    className="border-ink bg-background relative block h-(--frame-h) cursor-zoom-in overflow-hidden border"
                    onClick={() => show(n - 1)}
                    ref={(el) => {
                      frames.current[n - 1] = el;
                    }}
                    style={{ aspectRatio: p.w / p.h }}
                    type="button"
                  >
                    <Image
                      fill
                      alt={p.alt ?? ""}
                      className="ease-out-expo object-cover opacity-0 transition-opacity duration-400 data-loaded:opacity-100 motion-reduce:transition-none"
                      loading={i < FIRST_SCREEN ? "eager" : "lazy"}
                      onLoad={markLoaded}
                      ref={markIfLoaded}
                      sizes="320px"
                      src={src(p)}
                    />
                  </button>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </Rail>

      <dialog
        ref={dialog}
        aria-label={`Photo ${String(open + 1)} of ${String(photos.length)}`}
        className="ease-out-expo backdrop:ease-out-expo backdrop:bg-background/95 m-0 hidden h-dvh max-h-none w-screen max-w-none touch-pan-y flex-col items-center gap-5 border-0 bg-transparent px-4 py-6 opacity-0 transition-all transition-discrete duration-250 backdrop:opacity-0 backdrop:transition-all backdrop:transition-discrete backdrop:duration-250 open:flex open:opacity-100 open:backdrop:opacity-100 motion-reduce:transition-none motion-reduce:backdrop:transition-none starting:open:opacity-0 starting:open:backdrop:opacity-0"
      >
        {photo ? (
          <figure
            className={cn(styles.print, "my-auto min-h-0")}
            style={{ "--ratio": photo.w / photo.h } as React.CSSProperties}
          >
            <div className={cn(styles.enlarged, "relative aspect-(--ratio) w-full")}>
              <Image
                key={photo.id}
                fill
                alt={photo.alt ?? ""}
                className="object-contain opacity-0 transition-opacity duration-300 ease-out data-loaded:opacity-100 motion-reduce:transition-none"
                onLoad={markLoaded}
                ref={markIfLoaded}
                sizes="92vw"
                src={src(photo)}
              />
            </div>
          </figure>
        ) : null}
        <div className="text-meta flex items-center gap-5">
          <button className={control} onClick={() => step(-1)} type="button">
            &larr; prev
          </button>
          <span
            aria-live="polite"
            className={cn(styles.count, "text-muted text-center tabular-nums")}
          >
            <span aria-hidden>
              {open + 1} / {photos.length}
            </span>
            <span className="sr-only">
              photo {open + 1} of {photos.length}
            </span>
          </span>
          <button className={control} onClick={() => step(1)} type="button">
            next &rarr;
          </button>
          <button
            autoFocus
            className={cn(control, "ml-3")}
            onClick={() => dialog.current?.close()}
            type="button"
          >
            close
          </button>
        </div>
      </dialog>
    </>
  );
}
