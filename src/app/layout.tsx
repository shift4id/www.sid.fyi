import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Newsreader } from "next/font/google";
import { Footer } from "@/components/footer";
import { clientEnv } from "@/constants/env";
import { colors } from "@/constants/theme";
import { cn } from "@/utils/cn";
import "@/styles/globals.css";
import { siteDescription as description, fullName as name } from "@/utils/metadata";

const { WEBSITE_URL } = clientEnv;

const serif = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: colors.background },
    { media: "(prefers-color-scheme: dark)", color: colors.backgroundDark },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  title: { default: name, template: `%s | ${name}` },
  description,
  applicationName: "Sid A",
  authors: [{ name, url: WEBSITE_URL }],
  generator: "Next.js",
  referrer: "origin",
  creator: name,
  publisher: name,
  openGraph: { type: "website", url: WEBSITE_URL, siteName: name, title: name, description },
  twitter: {
    card: "summary_large_image",
    site: "@shift4id",
    creator: "@shift4id",
    title: name,
    description,
  },
  category: "personal",
};

export default function Layout({ children }: React.PropsWithChildren): React.ReactNode {
  return (
    <html
      data-scroll-behavior="smooth"
      className={cn("scroll-smooth antialiased", serif.variable)}
      lang="en"
    >
      <body className="bg-background text-foreground selection:bg-accent selection:text-background mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-4 font-serif text-base sm:px-6">
        {children}
        <Footer />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
