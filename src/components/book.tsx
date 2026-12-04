import { cn } from "@/utils/cn";
import styles from "./book.module.css";

export const face = "absolute top-0 h-full backface-hidden";

type SpineProps = React.PropsWithChildren<{ className?: string }>;

export function Spine({ className, children }: SpineProps): React.ReactNode {
  return (
    <span
      aria-hidden
      className={cn(
        styles.spine,
        face,
        "border-ink bg-background left-0 origin-left border",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SpineBand(): React.ReactNode {
  return (
    <span className="bg-highlight border-ink absolute inset-x-0 bottom-1/20 h-1/10 border-y" />
  );
}

export function Pages(): React.ReactNode {
  return (
    <span
      aria-hidden
      className={cn(styles.pages, face, "border-ink right-0 origin-right border-y")}
    />
  );
}
