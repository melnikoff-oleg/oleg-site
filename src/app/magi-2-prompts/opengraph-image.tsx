import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/seo/og";

export const alt = "MAGI-2 prompts: make an AI video ad on Higgsfield, all 7 prompts free";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({ title: "MAGI-2 prompts: make an AI video ad on Higgsfield", eyebrow: "Free prompts" });
}
