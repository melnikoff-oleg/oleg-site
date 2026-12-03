import type { Metadata } from "next";

const TITLE = "MAGI-2 Prompts: Make an AI Video Ad on Higgsfield (All 7 Prompts, Free)";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "All 7 prompts from my MAGI-2 tutorial, ready to copy: the product image, the first video, the voiceover, the scene, the character and the final 10-second AI video ad made on Higgsfield.",
  keywords: [
    "MAGI-2 prompts",
    "MAGI-2 tutorial",
    "Higgsfield prompts",
    "Higgsfield tutorial",
    "AI video ad prompt",
    "Higgsfield Cinema Studio",
    "AI product video",
  ],
  openGraph: {
    title: TITLE,
    description:
      "The 7 prompts behind a 10-second AI video ad made with MAGI-2 on Higgsfield, in the order I used them.",
    type: "article",
    url: "https://www.oleg.ae/magi-2-prompts",
    publishedTime: "2026-12-03T00:00:00Z",
    modifiedTime: "2026-12-03T00:00:00Z",
    authors: ["Oleg Melnikov"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: "The 7 prompts behind a 10-second AI video ad made with MAGI-2 on Higgsfield.",
  },
  alternates: { canonical: "https://www.oleg.ae/magi-2-prompts" },
};

export default function Magi2PromptsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
