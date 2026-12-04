import { cn } from "@/utils/cn";

/** idle: stopped. playing: spinning. hover: plays while its link (a `group`) is hovered or focused. */
type DeckState = "idle" | "playing" | "hover";

const spin = {
  idle: "",
  playing: "motion-safe:running",
  hover: "motion-safe:group-hover:running motion-safe:group-focus-visible:running",
} as const;
const arm = {
  idle: "-rotate-10",
  playing: "rotate-20",
  hover: "-rotate-10 group-hover:rotate-20 group-focus-visible:rotate-20",
} as const;
const knob = {
  idle: "",
  playing: "rotate-90",
  hover: "group-hover:rotate-90 group-focus-visible:rotate-90",
} as const;

const point = (r: number, deg: number): string => {
  const rad = (deg * Math.PI) / 180;
  return `${(50 + r * Math.cos(rad)).toFixed(2)} ${(50 + r * Math.sin(rad)).toFixed(2)}`;
};
/** Rings from label to rim, each broken twice by the glare. */
const rings = (count: number): string[] => {
  const step = 28 / (count - 1);
  return Array.from({ length: count }, (_, i) => {
    const r = 18.5 + step * i;
    const arc = (from: number): string =>
      `M${point(r, from)} A${String(r)} ${String(r)} 0 0 1 ${point(r, from + 165)}`;
    return `${arc(45)} ${arc(225)}`;
  });
};

interface GroovesProps {
  /** fewer on small records, so the rings stay apart */
  count?: number;
  className?: string;
}

/** Grooves as strokes: one line weight at any size. */
export function Grooves({ count = 9, className }: GroovesProps): React.ReactNode {
  return (
    <svg
      className={cn("text-ink absolute inset-0 size-full", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      viewBox="0 0 100 100"
    >
      {rings(count).map((d) => (
        <path key={d} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

interface DeckProps {
  state: DeckState;
  /** album art for the record's label */
  image?: string;
  loading?: boolean;
  className?: string;
}

/** The one turntable drawing: the home page's jukebox tile and the jukebox page share it. */
export function Deck({ state, image, loading, className }: DeckProps): React.ReactNode {
  const spinning = cn("motion-safe:animate-spin-slow motion-safe:paused", spin[state]);
  return (
    <div aria-hidden className={cn("bg-background border-ink border", className)}>
      <div className="border-ink absolute top-1/2 left-1/10 aspect-square w-3/4 -translate-y-1/2 rounded-full border">
        <Grooves className={spinning} />
        <div
          className={cn(
            "border-ink bg-highlight absolute inset-7/20 overflow-hidden rounded-full border bg-cover bg-center transition-opacity",
            loading && "opacity-30",
            spinning,
          )}
          style={image ? { backgroundImage: `url(${image})` } : undefined}
        >
          <div className="bg-background border-ink absolute inset-9/20 rounded-full border" />
        </div>
      </div>

      <div
        className={cn(
          "text-ink ease-slide absolute top-1/20 right-1/20 h-4/5 w-1/4 origin-[70%_10%] transition-transform duration-1000 motion-reduce:transition-none",
          arm[state],
        )}
      >
        <svg
          className="size-full overflow-visible"
          fill="none"
          preserveAspectRatio="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1}
          viewBox="0 0 100 300"
        >
          <circle
            className="fill-background"
            cx="70"
            cy="30"
            r="16"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            className="fill-background"
            cx="70"
            cy="30"
            r="6"
            vectorEffect="non-scaling-stroke"
          />
          <path d="M70 36 L70 200 Q70 236 46 252" vectorEffect="non-scaling-stroke" />
          <rect
            className="fill-background"
            height="34"
            rx="3"
            transform="rotate(28 42 265)"
            width="24"
            x="30"
            vectorEffect="non-scaling-stroke"
            y="248"
          />
          <path d="M84 14 L94 4" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <span className="bg-background border-ink absolute bottom-1/20 left-1/20 aspect-square w-1/10 rounded-full border">
        <span
          className={cn(
            "bg-ink absolute top-1/10 left-1/2 h-2/5 w-px origin-bottom transition-transform duration-500 motion-reduce:transition-none",
            knob[state],
          )}
        />
      </span>
      <span className="bg-background border-ink absolute top-full left-1/10 mt-px aspect-5/2 w-1/10 border border-t-0" />
      <span className="bg-background border-ink absolute top-full right-1/10 mt-px aspect-5/2 w-1/10 border border-t-0" />
    </div>
  );
}
