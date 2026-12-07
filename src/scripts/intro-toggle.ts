type Mode = "fun" | "boring";

const PARAM = "v";

const readMode = (): Mode =>
  new URLSearchParams(window.location.search).get(PARAM) === "boring" ? "boring" : "fun";

/**
 * Swaps each interest between its fun and boring wording. Both are in the
 * HTML; the mode lives in the URL (`?v=boring`) so it can be linked to.
 */
class IntroToggle extends HTMLElement {
  #mode: Mode = "fun";
  #abort = new AbortController();

  connectedCallback(): void {
    const { signal } = this.#abort;
    this.querySelector("button")?.addEventListener("click", () => this.#write(this.#other), {
      signal,
    });
    window.addEventListener("popstate", () => this.#show(readMode()), { signal });
    this.#show(readMode());
  }

  disconnectedCallback(): void {
    this.#abort.abort();
  }

  get #other(): Mode {
    return this.#mode === "fun" ? "boring" : "fun";
  }

  #write(mode: Mode): void {
    const url = new URL(window.location.href);
    if (mode === "boring") url.searchParams.set(PARAM, mode);
    else url.searchParams.delete(PARAM);
    window.history.replaceState(window.history.state, "", url);
    this.#show(mode);
  }

  #show(mode: Mode): void {
    if (mode === this.#mode) return;
    this.#mode = mode;
    for (const el of this.querySelectorAll<HTMLElement>("[data-mode]")) {
      el.hidden = el.dataset.mode !== mode;
    }
    const button = this.querySelector("button");
    if (button) button.textContent = `read the ${this.#other} version`;
  }
}

customElements.define("intro-toggle", IntroToggle);
