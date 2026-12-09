import type { ReactNode } from "react";
import { ResourcePageShell } from "@/components/resource-page-shell";
import { CopyButton } from "@/components/copy-button";
import {
  Answer,
  Block,
  Figure,
  Guide,
  GuideSection,
  GuideSteps,
  Out,
  Stats,
} from "@/components/guide";

// The setup page of Insta System (2026-12-09): Oleg's Claude Code system that runs an Instagram
// page with AI-made reels. The system itself lives in the public repo below. A reader makes a
// folder, opens Claude Code in it and pastes ONE line; SETUP.md in the repo then walks them through
// the rest (Higgsfield, Apify, the brand questions, the first reel). Keep this page short: the
// onboarding is in the repo, not here. The picture is the Overview board of his own page.

const REPO = "https://github.com/melnikoff-oleg/insta-system";
const HIGGSFIELD =
  "https://higgsfield.ai/s/higgsfield-general-campaign-yt-oleg-melnikov-lsRjCF";
const PROMPT =
  "Download and unpack https://github.com/melnikoff-oleg/insta-system/archive/refs/heads/main.tar.gz into this folder, then read SETUP.md and follow it to set up Insta System for my Instagram page.";
const MCP =
  "claude mcp add --scope user --transport http higgsfield https://mcp.higgsfield.ai/mcp";

function K({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-vivid-blue/15 px-1.5 py-0.5 font-mono text-sm text-silver [overflow-wrap:anywhere]">
      {children}
    </code>
  );
}

function Do({ children }: { children: ReactNode }) {
  return <ol className="list-none space-y-2.5 text-silver">{children}</ol>;
}

function Step({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden
        className="mt-2 size-1.5 shrink-0 rounded-full bg-vivid-blue/70"
      />
      <span className="min-w-0 flex-1">{children}</span>
    </li>
  );
}

function Paste({ label, text }: { label: string; text: string }) {
  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-base font-semibold text-silver">
          {label}
        </p>
        <CopyButton text={text} label="copy" />
      </div>
      <Block>{text}</Block>
    </div>
  );
}

const steps: { title: string; body: ReactNode }[] = [
  {
    title: "Make a folder and open Claude Code in it",
    body: (
      <Do>
        <Step>
          Make an empty folder anywhere on your computer. Name it after your
          page
        </Step>
        <Step>
          Open <Out href="https://claude.com/claude-code">Claude Code</Out> in
          that folder
        </Step>
      </Do>
    ),
  },
  {
    title: "Paste one line into the chat",
    body: (
      <div>
        <Do>
          <Step>
            Claude downloads the system and starts the setup. It tells you what
            to do at every step
          </Step>
        </Do>
        <Paste label="The line" text={PROMPT} />
      </div>
    ),
  },
  {
    title: "Connect Higgsfield",
    body: (
      <div>
        <Do>
          <Step>
            Higgsfield makes the video clips, the voice and the music. Make an
            account at <Out href={HIGGSFIELD}>higgsfield.ai</Out> and pick a
            plan with credits. One reel is about 100 credits
          </Step>
          <Step>Paste this line into a normal terminal, not into the chat</Step>
        </Do>
        <Paste label="Terminal line" text={MCP} />
        <Do>
          <Step>
            Start Claude Code again in the same folder, type <K>/mcp</K>, pick{" "}
            <K>higgsfield</K> and sign in. Then write <K>continue the setup</K>
          </Step>
        </Do>
      </div>
    ),
  },
  {
    title: "Connect Apify",
    body: (
      <Do>
        <Step>
          Apify reads Instagram: your own numbers and your competitors. Make a
          free account at <Out href="https://apify.com">apify.com</Out>. The
          free plan gives $5 a month
        </Step>
        <Step>
          Open Settings, then API &amp; Integrations, and copy your token.
          Claude shows you the file to paste it into
        </Step>
      </Do>
    ),
  },
  {
    title: "Answer the questions about your brand",
    body: (
      <Do>
        <Step>
          Claude asks about your business, your website, your colors and font,
          who should be on screen and which pages in your niche get views
        </Step>
        <Step>
          If you have a website, give the link first. Claude reads it and fills
          in most answers
        </Step>
      </Do>
    ),
  },
  {
    title: "Watch your first reel",
    body: (
      <Do>
        <Step>
          Claude finds the viral reels in your niche and offers three ideas. You
          pick one
        </Step>
        <Step>
          It makes the reel and opens a page on your computer with the video,
          the cover and the caption. Tell Claude what to fix, right in the chat
        </Step>
      </Do>
    ),
  },
];

const faq = [
  {
    q: "What is Insta System",
    a: "A free folder of instructions and scripts for Claude Code. With it Claude studies viral reels in your niche, plans a batch of reels for your brand, makes them with AI video and voice, and shows everything on one local page.",
  },
  {
    q: "How much does it cost",
    a: "The system is free. You pay for the tools it uses: Claude Code, Higgsfield credits (about 100 credits per reel) and Apify (about $1 for a week of research, with $5 free each month).",
  },
  {
    q: "Do I need to know how to code",
    a: "No. You paste one line and answer questions in plain words. Claude runs every command itself and tells you when it needs you to click something.",
  },
  {
    q: "Does it post to Instagram for me",
    a: "No. It makes the video, the cover and the caption. You post them yourself, then tell Claude which reel went live so it can read the numbers.",
  },
  {
    q: "Where does my data live",
    a: "On your computer, in the folder you made. Your Apify key stays in a local file and is never sent anywhere except Apify.",
  },
];

export default function InstaSystemPage() {
  return (
    <ResourcePageShell
      slug="insta-system"
      eyebrow="Free system"
      title="Insta System: run an Instagram page with Claude Code"
      subhead="A free system for Claude Code. It studies viral reels in your niche, makes AI reels for your brand and shows everything on one page. You set it up with one line."
      repoCta={{ href: REPO, label: "Open on GitHub" }}
      steps={steps.map((s) => ({ title: s.title, content: s.body }))}
      beforeSetup={
        <div className="mx-auto max-w-4xl px-6 pb-14 md:pb-16">
          <Figure
            src="/insta-system/board.webp"
            alt="The Overview board of Insta System: four zones named Watch, Decide, Make and Learn, with covers of reels and lines between them"
            caption="The board of my own page. Watch: viral reels from other pages. Decide: rules and ideas. Make: every batch of reels. Learn: what the numbers say."
          />
        </div>
      }
      setupContent={<GuideSteps steps={steps} />}
      howTo={{
        name: "Set up Insta System in Claude Code",
        description:
          "Make a folder, open Claude Code in it, paste one line, connect Higgsfield and Apify, answer questions about your brand and get your first AI-made reel.",
        steps: steps.map((s) => ({ name: s.title, text: s.title })),
      }}
      faq={faq}
      guide={
        <Guide>
          <GuideSection title="What happens every week">
            <Answer>
              You ask Claude in plain words. It checks your page and your
              competitors, tells you what worked, and makes the next batch of
              reels.
            </Answer>
            <Stats
              items={[
                { value: "1 line", label: "To set it up" },
                { value: "~100", label: "Higgsfield credits per reel" },
                { value: "~$1", label: "Research per week on Apify" },
                {
                  value: "4 tabs",
                  label: "Overview, Content, Research, Playbook",
                },
              ]}
            />
            <Paste
              label="Once a week"
              text="Check how my page is doing and what competitors posted."
            />
            <Paste
              label="When you want new reels"
              text="Make a batch of 5 reels."
            />
          </GuideSection>
        </Guide>
      }
      jsonLd={{
        title:
          "Insta System: Run an Instagram Page with Claude Code (Free, One-Line Setup)",
        description:
          "A free system for Claude Code that studies viral reels in your niche, makes AI reels for your brand and shows everything on one local page. Setup is one pasted line.",
        url: "https://www.oleg.ae/insta-system",
        datePublished: "2026-12-09",
        dateModified: "2026-12-09",
      }}
      boldaneCredit
    />
  );
}
