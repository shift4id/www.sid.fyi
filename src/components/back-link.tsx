import { Link } from "./link";

export function BackLink(): React.ReactNode {
  return (
    <Link
      className="group link-quiet text-small flex items-center gap-1 self-start pointer-coarse:-my-3 pointer-coarse:py-3"
      href="/"
    >
      <span
        aria-hidden
        className="transition-transform group-hover:-translate-x-1 group-focus-visible:-translate-x-1 motion-reduce:transition-none"
      >
        &larr;
      </span>
      home
    </Link>
  );
}
