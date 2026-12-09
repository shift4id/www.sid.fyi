import { scrollBehavior } from "./motion";

class BookRow extends HTMLElement {
  #abort = new AbortController();
  #open: HTMLButtonElement | null = null;

  connectedCallback(): void {
    const { signal } = this.#abort;

    for (const book of this.querySelectorAll<HTMLButtonElement>("[data-book]")) {
      book.addEventListener(
        "click",
        () => {
          if (this.#open === book) return this.#set(null);
          book.scrollIntoView({ behavior: scrollBehavior(), block: "nearest", inline: "nearest" });
          this.#set(book);
        },
        { signal },
      );
    }

    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape") this.#set(null);
      },
      { signal },
    );
    document.addEventListener(
      "pointerdown",
      (event) => {
        if (!(event.target as Element).closest("[data-book]")) this.#set(null);
      },
      { signal },
    );
  }

  disconnectedCallback(): void {
    this.#abort.abort();
  }

  #set(book: HTMLButtonElement | null): void {
    this.#open?.setAttribute("aria-expanded", "false");
    book?.setAttribute("aria-expanded", "true");
    this.#open = book;
  }
}

customElements.define("book-row", BookRow);
