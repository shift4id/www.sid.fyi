export function Page({ children }: React.PropsWithChildren): React.ReactNode {
  return (
    <main className="motion-safe:animate-page-in flex w-full grow flex-col gap-12 pt-12 pb-12 sm:pt-16">
      {children}
    </main>
  );
}
