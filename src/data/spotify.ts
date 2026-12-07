import { secrets } from "@/env";

const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = secrets();

const TOKEN_URL = "https://accounts.spotify.com/api/token";
const BASE_URL = "https://api.spotify.com/v1/me";
const TOP_PARAMS = new URLSearchParams({ limit: "10", time_range: "short_term" });

/** Give up on Spotify after this long, so a hang degrades like an error. */
const TIMEOUT_MS = 5000;

/** Refresh this long before Spotify says the token expires. */
const TOKEN_MARGIN_MS = 60_000;

interface SpotifyImages {
  images?: { url: string }[];
}

interface SpotifyItem {
  id: string;
  name: string;
  external_urls: { spotify: string };
}

type SpotifyArtist = SpotifyItem & SpotifyImages;

interface SpotifyTrack extends SpotifyItem {
  album: SpotifyImages;
  artists: { name: string }[];
}

export interface Profile {
  id: string;
  name: string;
  image?: string;
  url: string;
}

export interface Song extends Profile {
  artist: string;
}

let cached: { token: string; expiresAt: number } | undefined;

/**
 * Access tokens last an hour. One is kept per server instance; a cold
 * instance asks Spotify for a new one, which is cheap and unmetered.
 */
async function getAccessToken(): Promise<string> {
  if (cached && Date.now() < cached.expiresAt) return cached.token;

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${btoa(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`)}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: SPOTIFY_REFRESH_TOKEN,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`spotify token: ${String(response.status)}`);

  const { access_token: token, expires_in: expiresIn } = (await response.json()) as {
    access_token: string;
    expires_in: number;
  };
  cached = { token, expiresAt: Date.now() + expiresIn * 1000 - TOKEN_MARGIN_MS };
  return token;
}

async function get(path: string): Promise<Response> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { Authorization: `Bearer ${await getAccessToken()}` },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (response.status === 401) cached = undefined;
  if (!response.ok) throw new Error(`spotify ${path}: ${String(response.status)}`);
  return response;
}

const toProfile = (item: SpotifyItem, { images }: SpotifyImages): Profile => ({
  id: item.id,
  name: item.name,
  image: images?.[0]?.url,
  url: item.external_urls.spotify,
});

const toSong = (track: SpotifyTrack): Song => ({
  ...toProfile(track, track.album),
  artist: track.artists.map(({ name }) => name).join(", "),
});

/** A top-ten list, or `null` when Spotify could not be reached. */
async function getTop<Item, Result>(
  type: "artists" | "tracks",
  map: (item: Item) => Result,
): Promise<Result[] | null> {
  try {
    const response = await get(`/top/${type}?${TOP_PARAMS.toString()}`);
    const { items } = (await response.json()) as { items: Item[] };
    return items.map(map);
  } catch (error) {
    console.error(`top ${type} failed`, error);
    return null;
  }
}

export const getTopSongs = (): Promise<Song[] | null> => getTop("tracks", toSong);

export const getTopArtists = (): Promise<Profile[] | null> =>
  getTop("artists", (artist: SpotifyArtist) => toProfile(artist, artist));

/**
 * The song playing right now, or `null` when nothing is (including
 * podcasts and local files, which are not tracks). Throws when Spotify
 * could not be reached, so callers can tell "nothing" from "unknown".
 */
export async function getNowPlaying(): Promise<Song | null> {
  const response = await get("/player/currently-playing");
  if (response.status === 204) return null;

  const { is_playing: isPlaying, item } = (await response.json()) as {
    is_playing: boolean;
    item?: Partial<SpotifyTrack> | null;
  };
  if (!isPlaying || !item?.id || !item.album || !item.artists || !item.external_urls) return null;
  return toSong(item as SpotifyTrack);
}
