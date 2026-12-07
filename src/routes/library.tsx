import { BookRow } from "@/components/library/book-row";
import { ChapterOpener } from "@/components/opener";
import { Unavailable } from "@/components/section";
import { edgeCache, NO_STORE } from "@/data/cache";
import { getBooks } from "@/data/notion";
import { Layout } from "@/layout";
import { html } from "@/respond";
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
