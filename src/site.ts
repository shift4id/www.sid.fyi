export const siteUrl = "https://sid.fyi";
export const cdnUrl = "https://cdn.sid.fyi";

export const fullName = "Siddharth Adusumelli";
export const siteDescription = "A bit about Sid.";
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
    title: "Jukebox",
    description: "What I've had on repeat lately.",
    tagline: "what i’ve had on repeat lately.",
  },
  gallery: {
    title: "Gallery",
    description: "Photos I'm proudest of.",
    tagline: "photos i’m proudest of.",
  },
  library: {
    title: "Library",
    description: "Books I keep coming back to.",
    tagline: "books i keep coming back to.",
  },
  palette: {
    title: "Palette",
    description: "Colors I think are cool.",
    tagline: "colors i think are cool.",
  },
} as const;

export type Chapter = keyof typeof pages;
