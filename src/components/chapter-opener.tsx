import { pages } from "@/utils/metadata";
import { BackLink } from "./back-link";

interface ChapterOpenerProps {
  page: "jukebox" | "gallery" | "library";
}

export function ChapterOpener({ page }: ChapterOpenerProps): React.ReactNode {
  const { title, tagline } = pages[page];

  return (
    <header className="flex flex-col gap-8">
      <BackLink />
      <div className="flex flex-col gap-2">
        <h1 className="font-sans text-3xl leading-tight">{title.toLowerCase()}</h1>
        <p className="text-muted">{tagline}</p>
      </div>
    </header>
  );
}
