import type { ImageResponse } from "next/og";
import { renderShareImage, shareImageAlt, shareImageSize } from "@/utils/og";

const path = "/library";

export const alt = shareImageAlt(path);
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpengraphImage(): Promise<ImageResponse> {
  return renderShareImage(path);
}
