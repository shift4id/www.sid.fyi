import { Layout } from "@/components/layout";
import { ChapterOpener } from "@/components/opener";
import { Section } from "@/components/section";
import { SwatchFan } from "@/components/swatch-fan";
import type { Child } from "@/jsx/jsx-runtime";
import { pages } from "@/site";

interface Font {
  name: string;
  kind: string;
  role: string;
  description: string;
}

interface Color {
  token: string;
  name: string;
  hex: string;
  role: string;
  description: string;
}

const fonts: Font[] = [
  {
    name: "newsreader",
    kind: "serif",
    role: "everything",
    description:
      "a serif drawn by production type for reading long stories on screens; its letters change shape with the size they’re set at.",
  },
];

const swatches: Color[] = [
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
    role: "primary text",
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

const Specimen = ({
  sample,
  name,
  details,
  description,
}: {
  sample: Child;
  name: string;
  details: string;
  description: string;
}) => (
  <li class="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-5 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-x-8">
    {sample}
    <div class="flex max-w-prose flex-col gap-2 text-pretty">
      <h3 class="flex flex-wrap items-baseline gap-x-2">
        <span>{name}</span>
        <span class="text-muted tabular-nums">{details}</span>
      </h3>
      <p>{description}</p>
    </div>
  </li>
);

const tile = "border-ink mt-1 block aspect-square w-full border";

export const specimens = () => (
  <Layout title={pages.specimens.title} description={pages.specimens.description} path="/specimens">
    <ChapterOpener page="specimens" />
    <SwatchFan />
    <Section title="fonts">
      <ul class="flex flex-col gap-8">
        {fonts.map(({ name, kind, role, description }) => (
          <Specimen
            description={description}
            details={`${kind} · ${role}`}
            name={name}
            sample={
              <span
                aria-hidden="true"
                class={`${tile} flex items-center justify-center text-2xl leading-none sm:text-[2rem]`}
              >
                Aa
              </span>
            }
          />
        ))}
      </ul>
    </Section>
    <Section title="colors">
      <ul class="flex flex-col gap-8">
        {swatches.map(({ token, name, hex, role, description }) => (
          <Specimen
            description={description}
            details={`${hex} · ${role}`}
            name={name}
            sample={
              <span
                aria-hidden="true"
                class={tile}
                style={`background-color:var(--color-${token})`}
              />
            }
          />
        ))}
      </ul>
    </Section>
  </Layout>
);
