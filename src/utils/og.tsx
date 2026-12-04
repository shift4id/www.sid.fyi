import { ImageResponse } from "next/og";
import { colors } from "@/constants/theme";
import { fullName } from "./metadata";

const monogram = "SA";

async function loadFont(text: string): Promise<ArrayBuffer | undefined> {
  try {
    const params = new URLSearchParams({ family: "Newsreader:opsz,wght@72,400", text });
    const css = await fetch(`https://fonts.googleapis.com/css2?${params.toString()}`).then((r) =>
      r.text(),
    );
    const url = /src: url\((.+?)\) format\('(?:truetype|opentype)'\)/.exec(css)?.[1];
    if (!url) return undefined;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return undefined;
  }
}

interface MonogramOptions {
  width: number;
  height: number;
  fontSize: number;
  path?: string;
}

export async function renderMonogram({
  width,
  height,
  fontSize,
  path,
}: MonogramOptions): Promise<ImageResponse> {
  const font = await loadFont(`${monogram}${path ?? ""}`);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: fontSize * 0.15,
        width: "100%",
        height: "100%",

        background: colors.highlight,
        color: colors.foreground,
        fontFamily: font ? "Newsreader" : undefined,
        fontSize,
        lineHeight: 1,
      }}
    >
      <div style={{ display: "flex" }}>{monogram}</div>
      {path ? (
        <div style={{ display: "flex", fontSize: fontSize * 0.25, color: colors.muted }}>
          {path}
        </div>
      ) : null}
    </div>,
    {
      width,
      height,
      fonts: font ? [{ name: "Newsreader", data: font, weight: 400, style: "normal" }] : undefined,
    },
  );
}

export const shareImageSize = { width: 1200, height: 630 };

export const shareImageAlt = (path?: string): string => (path ? `${fullName}: ${path}` : fullName);

export const renderShareImage = (path?: string): Promise<ImageResponse> =>
  renderMonogram({ ...shareImageSize, fontSize: 240, path });
