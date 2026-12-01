"use client";

import { useEffect } from "react";
import { BackLink } from "@/components/back-link";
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
      <header className="flex flex-col gap-8">
        <BackLink />
        <div className="flex flex-col items-start gap-3">
          <h1 className="font-sans text-3xl leading-tight">something broke.</h1>
        </div>
      </header>
      <div className="flex flex-col gap-4">
        <p className="text-muted text-sm">trying again usually fixes it.</p>
        <button
          className="group flex cursor-pointer items-center gap-4 self-start py-1 text-left select-none"
          type="button"
          onClick={reset}
        >
          <span className="text-muted group-hover:text-accent group-focus-visible:text-accent transition group-hover:translate-x-1 group-focus-visible:translate-x-1">
            &rarr;
          </span>
          try again
        </button>
        {error.digest ? (
          <p className="text-muted text-xs">
            reference: <code className="select-all">{error.digest}</code>
          </p>
        ) : null}
      </div>
    </Page>
  );
}
