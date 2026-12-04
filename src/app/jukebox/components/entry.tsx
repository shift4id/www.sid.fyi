import { Link } from "@/components/link";

type EntryProps = React.PropsWithChildren<{
  position: number;
  href?: string;
  name?: string;
  detail?: string | null;
}>;

const row = "group flex items-center gap-5 focus-visible:outline-none";

export function Entry({ position, href, name, detail, children }: EntryProps): React.ReactNode {
  const body = (
    <>
      {children}
      <span className="flex min-w-0 flex-col">
        <span className="text-muted text-meta tabular-nums">{position}</span>
        <span className="group-hover:text-accent group-focus-visible:text-accent truncate leading-tight transition">
          {name ?? " "}
        </span>
        {detail === undefined ? null : (
          <span className="text-muted text-small truncate italic">{detail ?? " "}</span>
        )}
      </span>
    </>
  );

  return href ? (
    <Link className={row} href={href} target="_blank">
      {body}
    </Link>
  ) : (
    <div className={row}>{body}</div>
  );
}
