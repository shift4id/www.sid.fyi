export const siteUrl = "https://sid.fyi";
export const cdnUrl = "https://cdn.sid.fyi";

export const fullName = "siddharth adusumelli";
export const siteDescription = "a bit about sid.";
export const twitterHandle = "@shift4id";

export const colors = {
  background: "#fff8e7",
  foreground: "#16161d",
  muted: "#6c6c6d",
  highlight: "#81d8d0",
  /** Foreground at 55% over the background, as `--color-ink` mixes it. */
  ink: "#7f7c78",
} as const;

export const pages = {
  jukebox: {
    title: "jukebox",
    description: "what i’ve had on repeat lately.",
  },
  gallery: {
    title: "gallery",
    description: "photos i’m proudest of.",
  },
  library: {
    title: "library",
    description: "books i keep coming back to.",
  },
  palette: {
    title: "palette",
    description: "colors i think are cool.",
  },
} as const;

export type Chapter = keyof typeof pages;
