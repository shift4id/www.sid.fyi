/** Fetches a page of this site when its link is hovered, focused, or touched, so the click is instant. */
const seen = new Set([location.pathname]);

function prefetch({ target }: Event): void {
  const link = target instanceof Element ? target.closest("a") : null;
  if (!link || link.origin !== location.origin || seen.has(link.pathname)) return;
  seen.add(link.pathname);
  const hint = Object.assign(document.createElement("link"), { rel: "prefetch", href: link.href });
  document.head.append(hint);
}

for (const type of ["mouseover", "focusin", "touchstart"]) {
  document.addEventListener(type, prefetch, { passive: true });
}
