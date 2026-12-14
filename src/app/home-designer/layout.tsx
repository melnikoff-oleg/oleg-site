import type { Metadata } from "next";

const TITLE = "Home Designer: AI Interior Design App Made with Claude and Nano Banana 3 (Free Prompt)";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "Install my free Home Designer app in Claude, or copy the one prompt that builds it. It furnishes a floor plan with real furniture using Nano Banana 3 and films a video tour, all through Higgsfield MCP.",
  keywords: [
    "Nano Banana 3",
    "Nano Banana 3 tutorial",
    "AI interior design",
    "build an app with Claude",
    "Higgsfield MCP",
    "Claude install as app",
    "AI room tour",
  ],
  openGraph: {
    title: TITLE,
    description:
      "A free Claude app that furnishes a floor plan with real furniture and films a video tour. Install it, or copy the prompt and build your own.",
    type: "article",
    url: "https://www.oleg.ae/home-designer",
    publishedTime: "2026-12-14T00:00:00Z",
    modifiedTime: "2026-12-14T00:00:00Z",
    authors: ["Oleg Melnikov"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: "Install my AI interior design app in Claude, or copy the prompt that builds it.",
  },
  alternates: { canonical: "https://www.oleg.ae/home-designer" },
};

export default function HomeDesignerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
