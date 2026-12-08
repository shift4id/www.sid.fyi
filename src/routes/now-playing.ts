import { getNowPlaying } from "@/data/spotify";
import { edgeCache, NO_STORE } from "@/respond";

export async function nowPlaying(): Promise<Response> {
  try {
    return Response.json(await getNowPlaying(), {
      headers: { "Cache-Control": edgeCache(30, 30) },
    });
  } catch (error) {
    console.error("now-playing failed", error);
    return Response.json(
      { error: "Could not load now playing" },
      { status: 500, headers: { "Cache-Control": NO_STORE } },
    );
  }
}
