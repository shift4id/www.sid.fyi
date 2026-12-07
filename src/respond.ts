import type { Html } from "@/jsx/jsx-runtime";

export type Routes = Record<string, () => Response | Promise<Response>>;

export const html = (
  page: Html,
  { status = 200, cacheControl }: { status?: number; cacheControl?: string } = {},
): Response =>
  new Response(page.value, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      ...(cacheControl && { "Cache-Control": cacheControl }),
    },
  });
