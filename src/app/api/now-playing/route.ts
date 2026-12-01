import { NextResponse } from "next/server";
import { getNowPlaying } from "@/lib/spotify";

export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  try {
    const nowPlaying = await getNowPlaying();

    return NextResponse.json(nowPlaying ?? null, { status: 200 });
  } catch (err) {
    console.error("now-playing failed", err);
    return NextResponse.json({ error: "Could not load now playing" }, { status: 500 });
  }
}
