import { cx } from "@/jsx/cx";

const cards = [
  { bg: "bg-cosmic-latte", fg: "text-eigengrau", italic: false },
  { bg: "bg-international-orange", fg: "text-cosmic-latte", italic: true },
  { bg: "bg-eigengrau", fg: "text-tiffany-blue", italic: false },
  { bg: "bg-tiffany-blue", fg: "text-eigengrau", italic: true },
  { bg: "bg-middle-gray", fg: "text-cosmic-latte", italic: false },
];

export const SwatchFan = () => (
  <div aria-hidden="true" class="swatch-fan relative">
    {cards.map(({ bg, fg, italic }, i) => (
      <span
        class={cx("swatch-card border-ink absolute border", bg, fg, italic && "italic")}
        style={`--i:${i - (cards.length - 1) / 2}`}
      >
        Aa
      </span>
    ))}
  </div>
);
