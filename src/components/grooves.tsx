import { cx } from "@/jsx/cx";

interface Props {
  count?: number;
  class?: string;
  /** Any other attribute, such as a `data-*` hook, lands on the `<svg>`. */
  [attribute: `data-${string}`]: unknown;
}

const point = (r: number, deg: number): string => {
  const rad = (deg * Math.PI) / 180;
  return `${(50 + r * Math.cos(rad)).toFixed(2)} ${(50 + r * Math.sin(rad)).toFixed(2)}`;
};

export const Grooves = ({ count = 9, class: className, ...rest }: Props) => {
  const step = 28 / (count - 1);
  const rings = Array.from({ length: count }, (_, i) => {
    const r = 18.5 + step * i;
    const arc = (from: number): string =>
      `M${point(r, from)} A${String(r)} ${String(r)} 0 0 1 ${point(r, from + 165)}`;
    return `${arc(45)} ${arc(225)}`;
  });

  return (
    <svg
      class={cx("text-ink absolute inset-0 size-full", className)}
      fill="none"
      stroke="currentColor"
      stroke-width="1"
      viewBox="0 0 100 100"
      {...rest}
    >
      {rings.map((d) => (
        <path d={d} vector-effect="non-scaling-stroke" />
      ))}
    </svg>
  );
};
