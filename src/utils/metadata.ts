import type { Metadata } from "next";

export const fullName = "Siddharth Adusumelli";
export const siteDescription =
  "Siddharth Adusumelli: songs on repeat, photos, and books worth rereading.";

const twitterHandle = "@shift4id";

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
  colors: {
    title: "Colors",
    description: "Why everything here is the color it is.",
    tagline: "why everything here is the color it is.",
  },
} as const;

export type Chapter = keyof typeof pages;

export function shareMetadata(
  title: string,
  description: string,
  url: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: { type: "website", url, siteName: fullName, title, description },
    twitter: {
      card: "summary_large_image",
      site: twitterHandle,
      creator: twitterHandle,
      title,
      description,
    },
  };
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: `/${string}`;
}

export function pageMetadata({ title, description, path }: PageMetadataOptions): Metadata {
  const shareTitle = path === "/" ? title : `${title} | ${fullName}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    ...shareMetadata(shareTitle, description, path),
  };
}

export const chapterMetadata = (page: Chapter): Metadata =>
  pageMetadata({ ...pages[page], path: `/${page}` });
