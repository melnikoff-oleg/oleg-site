import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/seo/og";

export const alt = "Insta System: run an Instagram page with Claude Code, free, one-line setup";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({ title: "Insta System: run an Instagram page with Claude Code", eyebrow: "Free system" });
}
