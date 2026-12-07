import type { Child } from "@/jsx/jsx-runtime";

export const Section = ({ title, children }: { title: string; children?: Child }) => (
  <section class="flex flex-col gap-4">
    <h2 class="text-heading">{title}</h2>
    {children}
  </section>
);

export const Unavailable = ({ children }: { children?: Child }) => (
  <p class="text-muted text-small italic">{children} check back in a bit.</p>
);
