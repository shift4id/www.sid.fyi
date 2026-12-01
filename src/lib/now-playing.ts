"use client";

import { useEffect, useState } from "react";
import type { Song } from "./spotify";

const POLL_INTERVAL = 30_000;

async function fetchNowPlaying(): Promise<Song | null> {
  return fetch("/api/now-playing", { cache: "no-store" })
    .then((r) => (r.ok ? (r.json() as Promise<Song | null>) : null))
    .catch(() => null);
}

/** `undefined` while loading, `null` when nothing is playing. */
export function useNowPlaying(): Song | null | undefined {
  const [song, setSong] = useState<Song | null>();

  useEffect(() => {
    let active = true;

    const load = (): void => {
      void fetchNowPlaying().then((next) => {
        if (active) setSong(next);
      });
    };
    // poll only while visible, but always load once so a background tab isn't stuck loading
    const update = (): void => {
      if (document.visibilityState !== "hidden") load();
    };

    load();
    const interval = setInterval(update, POLL_INTERVAL);
    document.addEventListener("visibilitychange", update);

    return () => {
      active = false;
      clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return song;
}
