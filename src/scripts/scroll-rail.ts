import { scrollBehavior } from "./motion";

/** A horizontal scroller with back and forward arrows that page through it. */
class ScrollRail extends HTMLElement {
  #abort = new AbortController();
  #observer?: ResizeObserver;

  connectedCallback(): void {
    const track = this.querySelector("section");
    const arrows = this.querySelector<HTMLElement>("[data-arrows]");
    if (!track || !arrows) return;
    const [back, forward] = arrows.querySelectorAll("button");
    const { signal } = this.#abort;

    const update = (): void => {
      const atStart = track.scrollLeft <= 1;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      arrows.hidden = atStart && atEnd;
      back.disabled = atStart;
      forward.disabled = atEnd;
    };

    for (const button of [back, forward]) {
      button.addEventListener(
        "click",
        () =>
          track.scrollBy({
            left: Number(button.dataset.page) * track.clientWidth * 0.8,
            behavior: scrollBehavior(),
          }),
        { signal },
      );
    }

    track.addEventListener("scroll", update, { passive: true, signal });
    this.#observer = new ResizeObserver(update);
    this.#observer.observe(track);
    update();
  }

  disconnectedCallback(): void {
    this.#abort.abort();
    this.#observer?.disconnect();
  }
}

customElements.define("scroll-rail", ScrollRail);
