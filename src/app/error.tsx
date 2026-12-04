"use client";

import { useEffect } from "react";
import { Opener } from "@/components/opener";
import { Page } from "@/components/page";
import { fullName } from "@/utils/metadata";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps): React.ReactNode {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Page>
      <title>{`Error | ${fullName}`}</title>
      <Opener tagline="trying again usually fixes it." title="something broke." />
      <div className="flex flex-col gap-4">
        <button
          className="group hover:text-accent focus-visible:text-accent flex cursor-pointer items-center gap-2 self-start py-1 text-left transition select-none focus-visible:outline-none"
          type="button"
          onClick={reset}
        >
          <span
            aria-hidden
            className="text-muted group-hover:text-accent group-focus-visible:text-accent transition group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
          >
            &rarr;
          </span>
          try again
        </button>
        {error.digest ? (
          <p className="text-muted text-meta">
            reference: <span className="select-all">{error.digest}</span>
          </p>
        ) : null}
      </div>
    </Page>
  );
}
