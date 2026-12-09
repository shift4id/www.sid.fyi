import type { Song } from "@/data/spotify";

const POLL_INTERVAL = 30_000;

async function fetchNowPlaying(): Promise<Song | null> {
  try {
    const response = await fetch("/api/now-playing");
    return response.ok ? ((await response.json()) as Song | null) : null;
  } catch {
    return null;
  }
}

const line = (className: string, text: string): HTMLSpanElement => {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = text;
  return span;
};

class NowPlaying extends HTMLElement {
  #abort = new AbortController();
  #interval = 0;
  #shown: string | null | undefined;

  connectedCallback(): void {
    const load = (): void => void fetchNowPlaying().then((song) => this.#render(song));
    const update = (): void => {
      if (document.visibilityState !== "hidden") load();
    };

    load();
    this.#interval = window.setInterval(update, POLL_INTERVAL);
    document.addEventListener("visibilitychange", update, { signal: this.#abort.signal });
  }

  disconnectedCallback(): void {
    this.#abort.abort();
    window.clearInterval(this.#interval);
  }

  #render(song: Song | null): void {
    const id = song?.id ?? null;
    if (!this.isConnected || id === this.#shown) return;
    this.#shown = id;
    const playing = song !== null;

    for (const el of this.querySelectorAll("[data-deck-spin]")) {
      el.classList.toggle("motion-safe:running", playing);
    }
    const arm = this.querySelector("[data-deck-arm]");
    arm?.classList.toggle("rotate-20", playing);
    arm?.classList.toggle("-rotate-10", !playing);
    this.querySelector("[data-deck-knob]")?.classList.toggle("rotate-90", playing);

    const label = this.querySelector<HTMLElement>("[data-deck-label]");
    if (label) {
      label.classList.remove("opacity-30");
      label.style.backgroundImage = song?.image ? `url(${song.image})` : "";
    }

    const link = this.querySelector("a");
    if (link) {
      link.hidden = !playing;
      if (song) {
        link.href = song.url;
        link.setAttribute("aria-label", `${song.name} by ${song.artist} on spotify`);
      }
    }

    this.querySelector("figcaption")?.replaceChildren(
      ...(song
        ? [
            line("text-muted text-small mb-2 italic", "now playing"),
            line(
              "text-lead group-has-[a:hover]:text-accent group-has-[a:focus-visible]:text-accent text-balance transition-colors",
              song.name,
            ),
            line("text-muted text-small italic", song.artist),
          ]
        : [line("text-muted text-body italic", "nothing on the platter right now")]),
    );
  }
}

customElements.define("now-playing", NowPlaying);
