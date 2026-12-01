import NextLink from "next/link";

type LinkProps = Omit<React.ComponentProps<typeof NextLink>, "rel">;

export function Link(props: LinkProps): React.ReactNode {
  return <NextLink rel="noopener noreferrer" {...props} />;
}
