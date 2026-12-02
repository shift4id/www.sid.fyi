type SectionProps = React.PropsWithChildren<{ title: string }>;

export function Section({ title, children }: SectionProps): React.ReactNode {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading">{title}</h2>
      {children}
    </section>
  );
}
