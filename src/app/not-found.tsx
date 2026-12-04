import type { Metadata } from "next";
import { Opener } from "@/components/opener";
import { Page } from "@/components/page";
import { Cabinet } from "./components/cabinet";

export const metadata: Metadata = { title: "404", description: "You seem lost." };

export default function NotFound(): React.ReactNode {
  return (
    <Page>
      <Opener title="you seem lost." />
      <section aria-labelledby="elsewhere" className="flex flex-col gap-4">
        <p className="text-muted" id="elsewhere">
          maybe one of these?
        </p>
        <Cabinet className="grid max-w-md grid-cols-3 gap-4 sm:gap-6" />
      </section>
    </Page>
  );
}
