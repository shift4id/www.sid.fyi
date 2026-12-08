import { assets, development } from "@/assets";
import { Footer } from "@/components/footer";
import { type Child, Html } from "@/jsx/jsx-runtime";
import { colors, fullName, siteDescription, siteUrl, twitterHandle } from "@/site";

interface Props {
  title: string;
  description: string;
  /** Canonical path. Omit for pages that should not be indexed or shared as themselves. */
  path?: `/${string}`;
  children?: Child;
}

export function Layout({ title, description, path, children }: Props): Html {
  const home = path === undefined || path === "/";
  const pageTitle = title === fullName ? fullName : `${title} | ${fullName}`;
  const share = {
    title: home ? fullName : pageTitle,
    description: path === undefined ? siteDescription : description,
    url: home ? siteUrl : `${siteUrl}${path}`,
    image: `${siteUrl}/og/${home ? "home" : path.slice(1)}.png`,
    alt: home ? fullName : `${fullName}: ${path}`,
  };

  const document = (
    <html class="scroll-smooth antialiased" lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preload" href={assets.roman} as="font" type="font/woff2" crossorigin />
        <link rel="preload" href={assets.italic} as="font" type="font/woff2" crossorigin />
        <meta name="theme-color" content={colors.background} />
        {path === undefined && <meta name="robots" content="noindex" />}
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <meta name="application-name" content={fullName} />
        <link rel="author" href={siteUrl} />
        <meta name="author" content={fullName} />
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="referrer" content="origin" />
        <meta name="creator" content={fullName} />
        <meta name="publisher" content={fullName} />
        <meta name="category" content="personal" />
        {path !== undefined && <link rel="canonical" href={share.url} />}
        <meta property="og:title" content={share.title} />
        <meta property="og:description" content={share.description} />
        <meta property="og:url" content={share.url} />
        <meta property="og:site_name" content={fullName} />
        <meta property="og:image" content={share.image} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={share.alt} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content={twitterHandle} />
        <meta name="twitter:creator" content={twitterHandle} />
        <meta name="twitter:title" content={share.title} />
        <meta name="twitter:description" content={share.description} />
        <meta name="twitter:image" content={share.image} />
        <meta name="twitter:image:alt" content={share.alt} />
        <meta name="twitter:image:type" content="image/png" />
        <meta name="twitter:image:width" content="1200" />
        <meta name="twitter:image:height" content="630" />
        <link rel="icon" href="/icon.png" type="image/png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/apple-icon.png" type="image/png" sizes="180x180" />
        <link rel="stylesheet" href={assets.styles} />
        {development ? (
          <script type="module" src="/@vite/client" />
        ) : (
          // Vercel serves these itself: Web Analytics and Speed Insights.
          ["insights", "speed-insights"].map((name) => (
            <script defer src={`/_vercel/${name}/script.js`} />
          ))
        )}
        <script type="module" src={assets.scripts} />
      </head>
      <body class="bg-background text-foreground text-body mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-4 font-serif sm:px-6">
        <main class="motion-safe:animate-page-in flex w-full grow flex-col gap-12 pt-12 pb-12 sm:pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );

  return new Html(`<!doctype html>${document.value}`);
}
