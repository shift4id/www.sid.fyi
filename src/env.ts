const NAMES = [
  "NOTION_API_KEY",
  "BOOK_DATA_SOURCE_ID",
  "SPOTIFY_CLIENT_ID",
  "SPOTIFY_CLIENT_SECRET",
  "SPOTIFY_REFRESH_TOKEN",
] as const;

/** Every secret. Throws, naming the missing ones, so a bad setup fails at build and at start. */
export function secrets(): Record<(typeof NAMES)[number], string> {
  const missing = NAMES.filter((name) => !process.env[name]);
  if (missing.length > 0) throw new Error(`missing environment variables: ${missing.join(", ")}`);
  return process.env as Record<(typeof NAMES)[number], string>;
}
