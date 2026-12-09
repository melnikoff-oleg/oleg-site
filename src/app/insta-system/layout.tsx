import type { Metadata } from "next";

const TITLE = "Insta System: Run an Instagram Page with Claude Code (Free, One-Line Setup)";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "A free system for Claude Code that runs an Instagram page with AI-made reels: it studies viral reels in your niche, makes reels for your brand and shows everything on one local page. Paste one line to set it up.",
  keywords: [
    "Claude Code Instagram",
    "AI Instagram reels",
    "Instagram automation with Claude Code",
    "AI reels generator",
    "Higgsfield Claude Code",
    "faceless Instagram page with AI",
  ],
  openGraph: {
    title: TITLE,
    description:
      "One line in Claude Code sets up a system that studies viral reels in your niche and makes AI reels for your brand.",
    type: "article",
    url: "https://www.oleg.ae/insta-system",
    publishedTime: "2026-12-09T00:00:00Z",
    modifiedTime: "2026-12-09T00:00:00Z",
    authors: ["Oleg Melnikov"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: "One line in Claude Code sets up an Instagram page run by AI-made reels.",
  },
  alternates: { canonical: "https://www.oleg.ae/insta-system" },
};

export default function InstaSystemLayout({ children }: { children: React.ReactNode }) {
  return children;
}
