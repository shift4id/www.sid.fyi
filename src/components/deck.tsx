import { cx } from "@/jsx/cx";
import { Grooves } from "./grooves";

interface Props {
  /** `hover` plays while the surrounding `.group` is hovered or focused. */
  state: "idle" | "playing" | "hover";
  loading?: boolean;
  class?: string;
}

const SPIN = {
  idle: "",
  playing: "motion-safe:running",
  hover: "motion-safe:group-hover:running motion-safe:group-focus-visible:running",
};
const ARM = {
  idle: "-rotate-10",
  playing: "rotate-20",
  hover: "-rotate-10 group-hover:rotate-20 group-focus-visible:rotate-20",
};
const KNOB = {
  idle: "",
  playing: "rotate-90",
  hover: "group-hover:rotate-90 group-focus-visible:rotate-90",
};

/** The `data-deck-*` hooks let `now-playing` drive it. */
export const Deck = ({ state, loading = false, class: className }: Props) => {
  const spinning = cx("motion-safe:animate-spin-slow motion-safe:paused", SPIN[state]);

  return (
    <div aria-hidden="true" class={cx("bg-background border-ink border", className)}>
      <div class="border-ink absolute top-1/2 left-1/10 aspect-square w-3/4 -translate-y-1/2 rounded-full border">
        <Grooves class={spinning} data-deck-spin />
        <div
          class={cx(
            "border-ink bg-highlight absolute inset-7/20 overflow-hidden rounded-full border bg-cover bg-center transition-opacity",
            loading && "opacity-30",
            spinning,
          )}
          data-deck-label
          data-deck-spin
        >
          <div class="bg-background border-ink absolute inset-9/20 rounded-full border" />
        </div>
      </div>

      <div
        class={cx(
          "text-ink ease-slide absolute top-1/20 right-1/20 h-4/5 w-1/4 origin-[70%_10%] transition-transform duration-1000 motion-reduce:transition-none",
          ARM[state],
        )}
        data-deck-arm
      >
        <svg
          class="size-full overflow-visible"
          fill="none"
          preserveAspectRatio="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="1"
          viewBox="0 0 100 300"
        >
          <circle
            class="fill-background"
            cx="70"
            cy="30"
            r="16"
            vector-effect="non-scaling-stroke"
          />
          <circle
            class="fill-background"
            cx="70"
            cy="30"
            r="6"
            vector-effect="non-scaling-stroke"
          />
          <path d="M70 36 L70 200 Q70 236 46 252" vector-effect="non-scaling-stroke" />
          <rect
            class="fill-background"
            height="34"
            rx="3"
            transform="rotate(28 42 265)"
            width="24"
            x="30"
            vector-effect="non-scaling-stroke"
            y="248"
          />
          <path d="M84 14 L94 4" vector-effect="non-scaling-stroke" />
        </svg>
      </div>

      <span class="bg-background border-ink absolute bottom-1/20 left-1/20 aspect-square w-1/10 rounded-full border">
        <span
          class={cx(
            "bg-ink absolute top-1/10 left-1/2 h-2/5 w-px origin-bottom transition-transform duration-500 motion-reduce:transition-none",
            KNOB[state],
          )}
          data-deck-knob
        />
      </span>
      <span class="bg-background border-ink absolute top-full left-1/10 mt-px aspect-5/2 w-1/10 border border-t-0" />
      <span class="bg-background border-ink absolute top-full right-1/10 mt-px aspect-5/2 w-1/10 border border-t-0" />
    </div>
  );
};
