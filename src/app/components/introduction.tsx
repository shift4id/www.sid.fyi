"use client";

import { useSyncExternalStore } from "react";

export interface Interest {
  field: string;
  subjects: string[];
  line: string;
}

type Mode = "fun" | "boring";

const PARAM = "v";

const readMode = (): Mode =>
  new URLSearchParams(window.location.search).get(PARAM) === "boring" ? "boring" : "fun";

const CHANGE = "introduction-mode";

const writeMode = (mode: Mode): void => {
  const url = new URL(window.location.href);
  if (mode === "boring") url.searchParams.set(PARAM, mode);
  else url.searchParams.delete(PARAM);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(CHANGE));
};

const subscribe = (onChange: () => void): (() => void) => {
  window.addEventListener(CHANGE, onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener("popstate", onChange);
  };
};

const serverMode = (): Mode => "fun";

const fade = "motion-safe:animate-page-in";

interface IntroductionProps {
  intro: React.ReactNode;
  outro: React.ReactNode;
  interests: Interest[];
  aside?: React.ReactNode;
}

export function Introduction({
  intro,
  outro,
  interests,
  aside,
}: IntroductionProps): React.ReactNode {
  const mode = useSyncExternalStore(subscribe, readMode, serverMode);
  const other: Mode = mode === "fun" ? "boring" : "fun";

  return (
    <div className="flex flex-col gap-6 md:grid md:grid-cols-[minmax(0,1fr)_12rem] md:grid-rows-[auto_1fr] md:items-start md:gap-x-16">
      <div className="flex max-w-prose flex-col gap-6 leading-relaxed text-pretty">{intro}</div>
      <div className="order-2 flex max-w-prose flex-col gap-6 leading-relaxed text-pretty md:order-0 md:col-start-1">
        <div className="flex flex-col gap-2">
          <p>i’m interested in:</p>
          <ul aria-live="polite" className="marker:text-muted flex list-disc flex-col gap-1 pl-5">
            {interests.map(({ field, subjects, line }) => (
              <li key={field}>
                {field}:{" "}
                <span key={mode} className={fade}>
                  {mode === "fun" ? line : subjects.join(", ")}
                </span>
              </li>
            ))}
          </ul>
          <button
            className="text-muted decoration-rule hover:decoration-accent hover:text-accent focus-visible:text-accent focus-underline cursor-pointer self-start text-sm underline underline-offset-4 transition pointer-coarse:-my-3 pointer-coarse:py-3"
            onClick={() => writeMode(other)}
            type="button"
          >
            read the {other} version
          </button>
        </div>
        <p>{outro}</p>
      </div>
      {/* last in the DOM so the keyboard reaches it after the text; `order` places it on phones */}
      {aside ? (
        <div className="order-1 md:order-0 md:col-start-2 md:row-span-2 md:row-start-1">
          {aside}
        </div>
      ) : null}
    </div>
  );
}
