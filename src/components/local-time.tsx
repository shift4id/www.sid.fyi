"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "America/Los_Angeles",
});

const subscribe = (onChange: () => void): (() => void) => {
  let id: number;
  const tick = (): void => {
    id = window.setTimeout(
      () => {
        onChange();
        tick();
      },
      60_000 - (Date.now() % 60_000),
    );
  };
  tick();
  return () => window.clearTimeout(id);
};

const now = (): string => format.format(new Date()).toLowerCase();

/** No time on the server: it would be the build's. */
const never = (): null => null;

export function LocalTime(): React.ReactNode {
  const time = useSyncExternalStore(subscribe, now, never);

  return (
    <>
      {" "}
      <span className="text-muted">
        (where it’s{" "}
        <time className="tabular-nums">
          {time ?? (
            // holds the width until the clock arrives, so the line doesn't reflow
            <span aria-hidden className="invisible">
              0:00 pm
            </span>
          )}
        </time>
        )
      </span>
    </>
  );
}
