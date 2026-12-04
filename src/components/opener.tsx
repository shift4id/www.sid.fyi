import { BackLink } from "./back-link";

interface OpenerProps {
  title: string;
  tagline?: string;
}

export function Opener({ title, tagline }: OpenerProps): React.ReactNode {
  return (
    <header className="flex flex-col gap-8">
      <BackLink />
      <div className="flex flex-col gap-2">
        <h1 className="text-title">{title}</h1>
        {tagline ? <p className="text-muted">{tagline}</p> : null}
      </div>
    </header>
  );
}
