import type { Metadata } from "next";
import { ChapterOpener } from "@/components/chapter-opener";
import { Page } from "@/components/page";
import { pageMetadata, pages } from "@/utils/metadata";

export const metadata: Metadata = pageMetadata({ ...pages.colors, path: "/colors" });

interface Color {
  token: string;
  name: string;
  hex: string;
  role: string;
  description: string;
}

const colors: Color[] = [
  {
    token: "cosmic-latte",
    name: "cosmic latte",
    hex: "#fff8e7",
    role: "background",
    description:
      "a warm off-white, the color you get by blending the light of about 200,000 galaxies, which two johns hopkins astronomers did in 2002.",
  },
  {
    token: "eigengrau",
    name: "eigengrau",
    hex: "#16161d",
    role: "text",
    description:
      "a faintly blue near-black, the color you see when you close your eyes in a dark room (try it), which gustav fechner named “intrinsic gray” in 1860.",
  },
  {
    token: "middle-gray",
    name: "middle gray",
    hex: "#767676",
    role: "secondary text",
    description:
      "a neutral gray that reflects only 18% of the light hitting it yet looks halfway between black and white, which the cie made the official midpoint of lightness in 1976.",
  },
  {
    token: "international-orange",
    name: "international orange",
    hex: "#c0362c",
    role: "accent",
    description:
      "a rusty red-orange that started as the golden gate bridge’s primer; architect irving morrow liked it against the fog and kept it.",
  },
  {
    token: "tiffany-blue",
    name: "tiffany blue",
    hex: "#81d8d0",
    role: "highlight",
    description:
      "a pale robin’s-egg blue that has covered tiffany’s blue book since 1845; in 2001 pantone gave it the number 1837, the year the first tiffany store opened.",
  },
];

export default function Colors(): React.ReactNode {
  return (
    <Page>
      <ChapterOpener page="colors" />
      <ul className="flex flex-col gap-8">
        {colors.map(({ token, name, hex, role, description }) => (
          <li
            key={token}
            className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-5 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-x-8"
          >
            <span
              aria-hidden
              className="border-ink mt-1 block aspect-square w-full border"
              style={{ backgroundColor: `var(--color-${token})` }}
            />
            <div className="flex max-w-prose flex-col gap-2 leading-relaxed text-pretty">
              <h2 className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-lg">{name}</span>
                <span className="text-muted text-sm tabular-nums">
                  {hex} · {role}
                </span>
              </h2>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Page>
  );
}
