const SWIPE = 48;

const enlarged =
  "absolute inset-0 size-full object-contain opacity-0 transition-opacity duration-300 ease-out data-loaded:opacity-100 motion-reduce:transition-none";

const markLoaded = (img: HTMLImageElement): void => {
  img.dataset.loaded = "true";
};

/** Fades an image in once it has loaded, including when it already had. */
const fadeIn = (img: HTMLImageElement): void => {
  if (img.complete && img.naturalWidth > 0) markLoaded(img);
  else img.addEventListener("load", () => markLoaded(img), { once: true });
};

/**
 * The gallery: thumbnails that open one shared dialog showing a photo
 * enlarged. Arrow keys, the prev/next buttons, and a horizontal swipe turn
 * to the neighbouring photo, wrapping at either end.
 */
class FilmStrip extends HTMLElement {
  #abort = new AbortController();
  #open = 0;

  connectedCallback(): void {
    const dialog = this.querySelector("dialog");
    if (!dialog) return;
    const { signal } = this.#abort;
    const frames = [...this.querySelectorAll<HTMLButtonElement>("[data-frame]")];
    const count = frames.length;

    for (const img of this.querySelectorAll<HTMLImageElement>("[data-frame] img")) fadeIn(img);

    const show = (index: number): void => {
      this.#open = (index + count) % count;
      const frame = frames[this.#open];
      const thumb = frame.querySelector("img");
      const figure = dialog.querySelector<HTMLElement>("figure");
      const holder = dialog.querySelector<HTMLElement>("[data-print]");
      if (!thumb || !figure || !holder) return;

      figure.style.setProperty("--ratio", frame.dataset.ratio ?? "1");
      const img = new Image();
      img.alt = thumb.alt;
      img.className = enlarged;
      img.src = thumb.src;
      holder.replaceChildren(img);
      fadeIn(img);

      const n = String(this.#open + 1);
      dialog.setAttribute("aria-label", `photo ${n} of ${String(count)}`);
      dialog.querySelector("[data-count]")!.textContent = `${n} / ${String(count)}`;
      dialog.querySelector("[data-count-label]")!.textContent = `photo ${n} of ${String(count)}`;
    };
    const turn = (by: number): void => show(this.#open + by);

    for (const frame of frames) {
      frame.addEventListener(
        "click",
        () => {
          show(Number(frame.dataset.frame));
          dialog.showModal();
        },
        { signal },
      );
    }
    for (const button of dialog.querySelectorAll<HTMLButtonElement>("[data-turn]")) {
      button.addEventListener("click", () => turn(Number(button.dataset.turn)), { signal });
    }
    dialog
      .querySelector("[data-close]")
      ?.addEventListener("click", () => dialog.close(), { signal });

    let startX: number | null = null;
    let swiped = false;
    dialog.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "ArrowLeft") turn(-1);
        if (event.key === "ArrowRight") turn(1);
      },
      { signal },
    );
    dialog.addEventListener(
      "pointerdown",
      (event) => {
        startX = event.clientX;
        swiped = false;
      },
      { signal },
    );
    dialog.addEventListener(
      "pointerup",
      (event) => {
        if (startX === null) return;
        const dx = event.clientX - startX;
        startX = null;
        swiped = Math.abs(dx) >= SWIPE;
        if (swiped) turn(dx < 0 ? 1 : -1);
      },
      { signal },
    );
    dialog.addEventListener(
      "click",
      (event) => {
        if (!swiped && event.target === dialog) dialog.close();
      },
      { signal },
    );
    dialog.addEventListener("close", () => frames[this.#open]?.focus(), { signal });
  }

  disconnectedCallback(): void {
    this.#abort.abort();
  }
}

customElements.define("film-strip", FilmStrip);
