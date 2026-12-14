import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/seo/og";

export const alt = "Home Designer: an AI interior design app made with Claude and Nano Banana 3";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({ title: "Home Designer: an AI interior design app made with Claude", eyebrow: "Free app + prompt" });
}
