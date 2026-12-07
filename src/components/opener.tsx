import { type Chapter, pages } from "@/site";
import { BackLink } from "./back-link";

export const Opener = ({ title, tagline }: { title: string; tagline?: string }) => (
  <header class="flex flex-col gap-8">
    <BackLink />
    <div class="flex flex-col gap-2">
      <h1 class="text-title">{title}</h1>
      {tagline && <p class="text-muted">{tagline}</p>}
    </div>
  </header>
);

export const ChapterOpener = ({ page }: { page: Chapter }) => (
  <Opener tagline={pages[page].tagline} title={pages[page].title.toLowerCase()} />
);
