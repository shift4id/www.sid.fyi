export interface Assets {
  styles: string;
  scripts: string;
  roman: string;
  italic: string;
}

/** The production build replaces this with the hashed file names it produced. */
declare const __ASSETS__: Assets | undefined;

export const development = typeof __ASSETS__ === "undefined";

const FONTS = "/node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz";

/** In development Vite serves the source files directly. */
export const assets: Assets = development
  ? {
      styles: "/src/styles/global.css",
      scripts: "/src/scripts/main.ts",
      roman: `${FONTS}-normal.woff2`,
      italic: `${FONTS}-italic.woff2`,
    }
  : __ASSETS__!;
