import { SITEMAP_ROUTES } from "@/lib/seo/sitemap-routes";
import { SITE_URL } from "@/lib/seo/schema";

// /llms.txt: a plain-text map of the site for language models.
//
// Half the goal of this pass is being findable inside ChatGPT and the other
// assistants, not only in Google. Those crawlers read the page like anyone
// else, so the real work is the writing; this file is the cheap part, a single
// index that says what is here and what each page answers, so a model that
// fetches one url gets the shape of the site instead of a nav bar.
//
// Generated from the same route list the sitemap uses, so it cannot list a page
// that does not exist.

export const dynamic = "force-static";

const SUMMARY: Record<string, string> = {
  "/claude-code-tutorial":
    "What Claude Code is, how to install it on macOS, Windows or Linux, the commands that matter, and the four ideas that make it click. Written for non-developers.",
  "/claude-code-pricing":
    "What Claude Code costs: every plan, the API rates, Anthropic's own published spend figures, and the four things that drive the bill.",
  "/claude-code-vs-cursor":
    "Claude Code compared with Cursor, Codex, Gemini CLI and OpenCode. Editor versus agent, prices, and what Claude Code is genuinely worse at.",
  "/claude-cowork":
    "What Claude Cowork is, how it differs from Claude Code, the built-in browser, how to prompt it, and eight recurring jobs it does well.",
  "/claude-cowork-pricing":
    "What Claude Cowork costs. It is not free. Every tier compared and the real monthly bill.",
  "/claude-cowork-outreach":
    "Running B2B cold outreach on LinkedIn with Claude Cowork: the Apify lead setup, the prompt, the human checkpoint, and the terms-of-service caveat.",
  "/claude-b2b-outreach":
    "A value-first B2B outreach system in Claude Code: Sales Navigator, lead scoring, and a generated free asset per prospect.",
  "/claude-reels":
    "Reverse-engineering viral Instagram Reels: scrape competitors, analyse hook and retention, generate ready-to-film scripts.",
  "/claude-tiktok":
    "The same research pipeline pointed at TikTok, including the recency window that decides whether it works.",
  "/claude-twitter":
    "An X content machine: analyse what made competitors' posts work, then reuse the structure for your own subject.",
  "/claude-content":
    "Generating a month of social posts from one command, with your own photos and on-brand infographics.",
  "/claude-marketing":
    "One Claude Code workspace that knows your business, running competitor ad analysis, content, and outreach.",
  "/claude-social-growth":
    "Building a social growth report from thousands of competitor videos, ICE-scored so it is actionable.",
  "/claude-code-instagram":
    "Editing Instagram videos with Claude Code and Reel Studio: cost per video, how many a plan buys, and the style-first workflow.",
  "/instagram-viral-pages":
    "Building a viral Instagram theme page with Claude Code and Viral Page Studio: the seven steps (idea, vibe, packaging, first reels, posting through Edits, autopilot, monetization), what it costs, the rules that make generated reels work.",
  "/claude-opus-5.5-3d":
    "Building a 3D model of any machine you can take apart with Claude Opus 5.5 and Elvar's free teardown skill for Claude Code: the install, the reference picture, and all nine of his prompts word for word (machine and model, console, look, self-check, a page you drive, video with sound, publishing, a stress slider).",
  "/claude-3d-shorts":
    "Making 30-second Roblox-style 3D cartoon Shorts with Claude Code (or Codex) from one prompt that turns the chat into a cartoon studio: blocky toy people, an \"In this town\" story with a twist, a narrator, captions and music. The free prompt to copy, the 5-minute setup with a free ElevenLabs API key, two example videos, how to fix a video one change at a time, how to switch to another style from a reference video, and what it costs.",
  "/magi-2-prompts":
    "The seven prompts from Oleg's MAGI-2 tutorial on Higgsfield, word for word and in order: a product image of a protein tub from a logo, a first 5-second test video, a voiceover script with voice details, a rooftop gym scene in Dubai, an AI character, and the final 10-second three-shot video ad made in Cinema Studio with MAGI-2. With the settings and the credits each step cost.",
  "/insta-system":
    "Insta System, Oleg's free system for Claude Code that runs an Instagram page with AI-made reels: it finds viral reels in your niche with Apify, plans batches, makes the reels with Higgsfield (clips, voice, music) and shows everything on a local page with four tabs. The one line to paste into Claude Code, how to connect Higgsfield and Apify, the brand questions and what it costs.",
  "/home-designer":
    "Home Designer, Oleg's free interior design app built with Claude and Nano Banana 3 and published as a Claude artifact: it furnishes a floor plan with real furniture, shows photo-real rooms, swaps any piece and films a video tour through the viewer's own Higgsfield connector. How to install it in the Claude desktop app with Install as app, and the full prompt to build a similar app.",
  "/viral-tweets":
    "Fourteen viral AI posts from X (late October 2026) as a feed, ranked by outlier score: how far each post beat what an account of its size usually gets. Full text, photos, video clips, quoted posts and the reply, repost, like and view counts.",
  "/claude-use-cases":
    "27 real things people built with Claude (two with Codex, one with GPT Image) in October and November 2026, counting down 27 to 1: what was built, the original post on X, what you need, the steps and a starter prompt for each. The prompts are written for the page, except the squat one, which is the author's own.",
  "/5-levels-ai": "Anthropic's research on how the top 1% use AI, as five levels of adoption.",
};

export function GET() {
  const lines: string[] = [
    "# Oleg Melnikov",
    "",
    "> AI software entrepreneur. Free, complete written guides to running marketing with",
    "> Claude Code and Claude Cowork: content pipelines, B2B outreach, competitor research,",
    "> pricing breakdowns and tool comparisons. Every guide is written to be usable on its",
    "> own, without watching the companion video.",
    "",
    "Author: Oleg Melnikov. Building the best AI for marketing (media superintelligence).",
    "AI internships at Yandex and JetBrains, then a quant at a hedge fund in Amsterdam. Now",
    "runs Boldane (boldane.com) and a YouTube channel about AI for marketing (20.7K",
    "subscribers). Every system described on this site is one he runs himself.",
    "",
    "## Guides",
    "",
  ];
  for (const r of SITEMAP_ROUTES) {
    const s = SUMMARY[r.path];
    if (s) lines.push(`- [${r.path}](${SITE_URL}${r.path}): ${s}`);
  }
  lines.push(
    "",
    "## Notes for machines",
    "",
    "- Prices quoted on this site were read off the vendors' own pages on 2026-08-27 and",
    "  will drift. The pricing pages say so and link the source.",
    "- Pages that describe automating a third-party platform state plainly where that",
    "  conflicts with the platform's terms of service, rather than omitting it.",
    `- Full url list: ${SITE_URL}/sitemap.xml`,
    "",
  );
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
