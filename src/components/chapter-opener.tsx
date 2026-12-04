import { type Chapter, pages } from "@/utils/metadata";
import { Opener } from "./opener";

interface ChapterOpenerProps {
  page: Chapter;
}

export function ChapterOpener({ page }: ChapterOpenerProps): React.ReactNode {
  const { title, tagline } = pages[page];

  return <Opener tagline={tagline} title={title.toLowerCase()} />;
}
