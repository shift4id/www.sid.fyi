import { secrets } from "@/env";

const { BOOK_DATA_SOURCE_ID, NOTION_API_KEY } = secrets();

const NOTION_VERSION = "2025-09-03";

const TIMEOUT_MS = 5000;

export interface Book {
  id: string;
  title: string;
  author: string;
  image?: string;
  summary: string;
}

interface RichText {
  plain_text?: string;
}

interface Row {
  object: string;
  id: string;
  properties?: {
    Title?: { title?: RichText[] };
    Author?: { rich_text?: RichText[] };
    Image?: { url?: string | null };
    Summary?: { rich_text?: RichText[] };
  };
}

const text = (parts: RichText[] = []): string =>
  parts
    .map((part) => part.plain_text ?? "")
    .join("")
    .trim();

function toBook(row: Row): Book | undefined {
  const title = text(row.properties?.Title?.title);
  const author = text(row.properties?.Author?.rich_text);
  if (row.object !== "page" || !title || !author) {
    console.warn(`skipping notion row ${row.id}: missing title or author`);
    return undefined;
  }
  return {
    id: row.id,
    title,
    author,
    image: row.properties?.Image?.url || undefined,
    summary: text(row.properties?.Summary?.rich_text),
  };
}

export async function getBooks(): Promise<Book[] | null> {
  try {
    const rows: Row[] = [];
    let cursor: string | undefined;
    do {
      const response = await fetch(
        `https://api.notion.com/v1/data_sources/${BOOK_DATA_SOURCE_ID}/query`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${NOTION_API_KEY}`,
            "Content-Type": "application/json",
            "Notion-Version": NOTION_VERSION,
          },
          body: JSON.stringify({
            filter: { property: "Read", checkbox: { equals: true } },
            sorts: [{ property: "Author", direction: "ascending" }],
            start_cursor: cursor,
          }),
          signal: AbortSignal.timeout(TIMEOUT_MS),
        },
      );
      if (!response.ok) throw new Error(`notion: ${String(response.status)}`);
      const page = (await response.json()) as {
        results: Row[];
        has_more: boolean;
        next_cursor: string | null;
      };
      rows.push(...page.results);
      cursor = page.has_more ? (page.next_cursor ?? undefined) : undefined;
    } while (cursor);

    return rows.map(toBook).filter((book) => book !== undefined);
  } catch (error) {
    console.error("books failed", error);
    return null;
  }
}
