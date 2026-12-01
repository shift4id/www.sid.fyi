import type { Metadata } from "next";
import { BackLink } from "@/components/back-link";
import { Page } from "@/components/page";
import { Cabinet } from "./components/cabinet";

export const metadata: Metadata = { title: "404", description: "You seem lost." };

export default function NotFound(): React.ReactNode {
  return (
    <Page>
      <header className="flex flex-col gap-8">
        <BackLink />
        <div className="flex flex-col items-start gap-3">
          <span aria-hidden className="text-muted font-sans text-5xl leading-none">
            404
          </span>
          <h1 className="font-sans text-3xl leading-tight">you seem lost.</h1>
        </div>
      </header>
      <section aria-labelledby="elsewhere" className="flex flex-col gap-4">
        <p className="text-muted" id="elsewhere">
          maybe one of these?
        </p>
        <Cabinet className="grid max-w-md grid-cols-3 gap-4 sm:gap-6" />
      </section>
    </Page>
  );
}
