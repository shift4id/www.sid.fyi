const format = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "America/Los_Angeles",
});

/** Fills its `<time>` with the current bay-area time and keeps it on the minute. */
class LocalTime extends HTMLElement {
  #timer = 0;

  connectedCallback(): void {
    this.#tick();
  }

  disconnectedCallback(): void {
    window.clearTimeout(this.#timer);
  }

  #tick(): void {
    const time = this.querySelector("time");
    if (time) time.textContent = format.format(new Date()).toLowerCase();
    this.#timer = window.setTimeout(() => this.#tick(), 60_000 - (Date.now() % 60_000));
  }
}

customElements.define("local-time", LocalTime);
