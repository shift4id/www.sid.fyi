import type { ImageResponse } from "next/og";
import { renderShareImage, shareImageAlt, shareImageSize } from "@/utils/og";

export const alt = shareImageAlt();
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpengraphImage(): Promise<ImageResponse> {
  return renderShareImage();
}
