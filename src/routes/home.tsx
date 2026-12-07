import { Cabinet } from "@/components/cabinet";
import { type Interest, Introduction } from "@/components/home/introduction";
import { LocalTime } from "@/components/home/local-time";
import { Layout } from "@/layout";
import { fullName, siteDescription } from "@/site";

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

const intro = (
  <>
    <p>
      hey, i’m sid. i’m an engineer based in the bay area <LocalTime />.
    </p>
    <p>
      i’m a member of technical staff at{" "}
      <a class="link-inline" href="https://ode.com" rel="noopener noreferrer" target="_blank">
        ode with anthropic
      </a>
      , where i help companies put frontier ai into practice{" "}
      <span class="text-muted">(applied ai &amp; evals)</span>.
    </p>
    <p>
      i draw inspiration from dieter rams’ “less, but better” and louis sullivan’s “form follows
      function.” still working on both. i’m also a little too into fonts and{" "}
      <a class="link-inline" href="/palette" rel="noopener noreferrer">
        colors
      </a>
      .
    </p>
  </>
);

const outro = (
  <>
    say hi at{" "}
    <a class="link-inline" href="mailto:hi@sid.fyi" rel="noopener noreferrer">
      hi@sid.fyi
    </a>
    . i read everything.
  </>
);

export const home = () => (
  <Layout title={fullName} description={siteDescription} path="/">
    <h1 class="text-display text-balance">{fullName.toLowerCase()}</h1>
    <Introduction interests={interests} intro={intro} outro={outro} aside={<Cabinet />} />
  </Layout>
);
