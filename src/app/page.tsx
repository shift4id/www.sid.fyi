import type { Metadata } from "next";
import { Link } from "@/components/link";
import { LocalTime } from "@/components/local-time";
import { Page } from "@/components/page";
import { fullName, pageMetadata, siteDescription } from "@/utils/metadata";
import { Cabinet } from "./components/cabinet";
import { type Interest, Introduction } from "./components/introduction";

export const metadata: Metadata = pageMetadata({
  title: fullName,
  description: siteDescription,
  path: "/",
});

const interests: Interest[] = [
  {
    field: "psychology",
    subjects: ["behavioral", "social"],
    line: "wondering why people do what they do",
  },
  {
    field: "philosophy",
    subjects: ["metaphysics", "epistemology"],
    line: "overthinking everything, but on purpose",
  },
  {
    field: "design",
    subjects: ["architecture", "product"],
    line: "obsessing over interactions you’ll never notice",
  },
  {
    field: "visual arts",
    subjects: ["photography", "cinematography"],
    line: "watching too many movies and calling it research",
  },
];

const inline = "text-accent hover:underline focus-underline underline-offset-4";

const email = (
  <Link className={inline} href="mailto:hi@sid.fyi">
    hi@sid.fyi
  </Link>
);

export default function Home(): React.ReactNode {
  return (
    <Page>
      <h1 className="text-display text-balance">{fullName.toLowerCase()}</h1>
      <Introduction
        aside={<Cabinet />}
        interests={interests}
        intro={
          <>
            <p>
              hey, i’m sid. i’m an engineer based in the bay area
              <LocalTime />.
            </p>
            <p>
              i work on applied ai and evals at{" "}
              <Link className={inline} href="https://ode.com" target="_blank">
                ode with anthropic
              </Link>
              . i help companies ship ai into their products, then build the tools that tell us
              whether it actually works.
            </p>
            <p>
              i build by two rules, borrowed from people who did it better: dieter rams’ “less, but
              better” and louis sullivan’s “form follows function.” still working on both. i’m also
              a little too into fonts and{" "}
              <Link className={inline} href="/colors">
                colors
              </Link>
              .
            </p>
          </>
        }
        outro={<>say hi at {email}. i read everything.</>}
      />
    </Page>
  );
}
