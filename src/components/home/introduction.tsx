import type { Child } from "@/jsx/jsx-runtime";

export interface Interest {
  field: string;
  subjects: string[];
  line: string;
}

interface Props {
  interests: Interest[];
  intro: Child;
  outro: Child;
  aside: Child;
}

const fade = "motion-safe:animate-page-in";

export const Introduction = ({ interests, intro, outro, aside }: Props) => (
  <div class="flex flex-col gap-6 md:grid md:grid-cols-[minmax(0,1fr)_12rem] md:grid-rows-[auto_1fr] md:items-start md:gap-x-16">
    <div class="flex max-w-prose flex-col gap-6 text-pretty">{intro}</div>
    <div class="flex max-w-prose flex-col gap-6 text-pretty md:col-start-1">
      <intro-toggle class="flex flex-col gap-2">
        <p>i’m interested in:</p>
        <ul aria-live="polite" class="marker:text-muted flex list-disc flex-col gap-1 pl-5">
          {interests.map(({ field, subjects, line }) => (
            <li>
              <span class="decoration-highlight underline underline-offset-4">{field}</span>:{" "}
              <span class={fade} data-mode="fun">
                {line}
              </span>{" "}
              <span class={fade} data-mode="boring" hidden>
                {subjects.join(", ")}
              </span>
            </li>
          ))}
        </ul>
        <button
          class="link-inline text-small cursor-pointer self-start pointer-coarse:-my-3 pointer-coarse:py-3"
          type="button"
        >
          read the boring version
        </button>
      </intro-toggle>
      <p>{outro}</p>
    </div>
    <div class="md:col-start-2 md:row-span-2 md:row-start-1">{aside}</div>
  </div>
);
