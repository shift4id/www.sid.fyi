import { Cabinet } from "@/components/cabinet";
import { Layout } from "@/components/layout";
import { Opener } from "@/components/opener";

export const notFound = () => (
  <Layout title="404" description="you seem lost.">
    <Opener title="you seem lost." />
    <section aria-labelledby="elsewhere" class="flex flex-col gap-4">
      <p class="text-muted" id="elsewhere">
        maybe one of these?
      </p>
      <Cabinet class="grid max-w-md grid-cols-3 gap-4 sm:gap-6" />
    </section>
  </Layout>
);

export const serverError = () => (
  <Layout title="error" description="something broke.">
    <Opener tagline="trying again usually fixes it." title="something broke." />
    <div class="flex flex-col gap-4">
      {/* oxlint-disable-next-line jsx-a11y/anchor-is-valid -- an empty href reloads the page, with no script. */}
      <a
        class="group hover:text-accent focus-visible:text-accent flex cursor-pointer items-center gap-2 self-start py-1 text-left transition select-none focus-visible:outline-none"
        href=""
      >
        <span
          aria-hidden="true"
          class="text-muted group-hover:text-accent group-focus-visible:text-accent transition group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
        >
          &rarr;
        </span>
        try again
      </a>
    </div>
  </Layout>
);
