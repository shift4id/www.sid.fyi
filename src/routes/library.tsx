import { BookRow } from "@/components/book-row";
import { Layout } from "@/components/layout";
import { ChapterOpener } from "@/components/opener";
import { Unavailable } from "@/components/section";
import { getBooks } from "@/data/notion";
import { edgeCache, html, NO_STORE } from "@/respond";
import { pages } from "@/site";

export async function library(): Promise<Response> {
  const books = await getBooks();

  const page = (
    <Layout title={pages.library.title} description={pages.library.description} path="/library">
      <ChapterOpener page="library" />
      {books?.length ? (
        <BookRow books={books} />
      ) : (
        <Unavailable>the shelves are out of reach.</Unavailable>
      )}
    </Layout>
  );

  // An empty shelf is never cached, so the next visitor retries.
  return html(page, { cacheControl: books?.length ? edgeCache(3600, 86_400) : NO_STORE });
}
