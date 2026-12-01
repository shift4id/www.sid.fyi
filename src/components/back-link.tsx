import { Link } from "./link";

export function BackLink(): React.ReactNode {
  return (
    <Link
      className="text-muted hover:text-accent focus-visible:text-accent focus-underline self-start text-sm transition pointer-coarse:-my-3 pointer-coarse:py-3"
      href="/"
    >
      &larr; home
    </Link>
  );
}
