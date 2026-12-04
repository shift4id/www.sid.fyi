import type { Metadata } from "next";
import { Suspense } from "react";
import { ChapterOpener } from "@/components/chapter-opener";
import { Page } from "@/components/page";
import { Unavailable } from "@/components/unavailable";
import { getBooks } from "@/lib/notion";
import { pageMetadata, pages } from "@/utils/metadata";
import { BookRow } from "./components/book-row";

async function Books(): Promise<React.ReactNode> {
  const books = await getBooks().catch((err: unknown) => {
    console.error("books failed", err);
    return [];
  });
  if (books.length === 0) return <Unavailable>the shelves are out of reach.</Unavailable>;
  return <BookRow books={books} />;
}

export const metadata: Metadata = pageMetadata({ ...pages.library, path: "/library" });
export const revalidate = 3600;

export default function Library(): React.ReactNode {
  return (
    <Page>
      <ChapterOpener page="library" />
      <Suspense fallback={<BookRow />}>
        <Books />
      </Suspense>
    </Page>
  );
}
