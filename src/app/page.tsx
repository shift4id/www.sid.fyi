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

const inline =
  "decoration-accent hover:text-accent focus-visible:text-accent focus-underline underline underline-offset-4 transition";

const email = (
  <Link className={inline} href="mailto:hi@sid.fyi">
    hi@sid.fyi
  </Link>
);

export default function Home(): React.ReactNode {
  return (
    <Page>
      <h1 className="sr-only">{fullName}</h1>
      <Introduction
        aside={<Cabinet />}
        interests={interests}
        intro={
          <>
            <p>
              hey, i’m siddharth! an engineer born, raised, and still based in the bay area, ca
              <LocalTime />.
            </p>
            <p>
              i work on applied ai and evals at{" "}
              <Link className={inline} href="https://ode.com" target="_blank">
                ode with anthropic
              </Link>
              .
            </p>
            <p>
              i build by two rules, borrowed from people who did it better: dieter rams’ “less, but
              better” and louis sullivan’s “form follows function.” still working on both.
            </p>
          </>
        }
        outro={<>say hi at {email}. i read everything.</>}
      />
    </Page>
  );
}
