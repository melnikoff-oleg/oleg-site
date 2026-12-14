import type { ReactNode } from "react";
import { ResourcePageShell } from "@/components/resource-page-shell";
import { CopyButton } from "@/components/copy-button";
import { Answer, Block, Figure, Guide, GuideSection, Out } from "@/components/guide";
import { PROMPT } from "./prompt";

// The free page behind Oleg's Home Designer video (2026-12-14, sponsored by Higgsfield): an
// interior design app he built with Claude and Nano Banana 3, published as a Claude artifact.
// Two things here: how to install his app in Claude (Install as app), and the prompt that builds
// a similar one, word for word (./prompt.ts). The picture is a room the app made of his own flat.

const APP = "https://claude.ai/artifact/FL2QoMdUggvyU9UJbgeyGP";
const HIGGSFIELD = "https://higgsfield.ai/ab/qavjcb";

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
      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-vivid-blue/70" />
      <span className="min-w-0 flex-1">{children}</span>
    </li>
  );
}

function Paste({ label, text }: { label: string; text: string }) {
  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-base font-semibold text-silver">{label}</p>
        <CopyButton text={text} label="copy" />
      </div>
      <Block>{text}</Block>
    </div>
  );
}

const OPEN_MESSAGE = `Open this artifact: ${APP}`;

// Five big steps, in the order he shows them in the video (3:19 to 5:46). One action per step.
const steps: { title: string; body: ReactNode }[] = [
  {
    title: "Get Higgsfield",
    body: (
      <Do>
        <Step>
          The app makes its pictures and videos with Higgsfield. Open{" "}
          <Out href={HIGGSFIELD}>this Higgsfield page</Out>, make an account and connect it to Claude
        </Step>
        <Step>
          The code <K>HIGGSGIFT_75</K> gives up to 75% off
        </Step>
      </Do>
    ),
  },
  {
    title: "Open Claude on your computer",
    body: (
      <Do>
        <Step>
          You need the <Out href="https://claude.com/download">Claude app for Mac or Windows</Out>. The
          website and the phone app cannot install apps
        </Step>
        <Step>
          In the Claude app go to the <K>Code</K> tab
        </Step>
      </Do>
    ),
  },
  {
    title: "Paste this message into the chat",
    body: (
      <div>
        <Paste label="Copy and send it" text={OPEN_MESSAGE} />
        <div className="mt-4">
          <Do>
            <Step>Claude shows a card of the app. Click it. The app opens right next to the chat</Step>
          </Do>
        </div>
      </div>
    ),
  },
  {
    title: "Install it",
    body: (
      <Do>
        <Step>
          Press the three dots above the app, then <K>Details</K>, then <K>Install as app</K>
        </Step>
        <Step>
          No such button? Your Claude is old. Open <K>Settings</K>, press <K>Check for Updates</K> and
          try again
        </Step>
      </Do>
    ),
  },
  {
    title: "Open Home Designer",
    body: (
      <Do>
        <Step>
          It is now a normal app on your computer. Search for <K>Home Designer</K> and open it
        </Step>
        <Step>
          You see my apartment, already furnished. Press Swap on any piece to change it. Every button
          shows its price in Higgsfield credits before you press
        </Step>
      </Do>
    ),
  },
];

// Bigger than the shared GuideSteps: a large number and a large title per step, so the page reads
// as five actions at a glance (Oleg, 2026-12-14: steps must be big and clear).
function BigSteps() {
  return (
    <ol className="mt-8 space-y-6">
      {steps.map((s, i) => (
        <li
          key={s.title}
          id={`step-${i + 1}`}
          className="scroll-mt-24 rounded-2xl border border-hairline bg-vivid-blue/5 p-5 md:p-7"
        >
          <h3 className="flex items-center gap-4 font-display text-2xl font-semibold text-silver md:text-3xl">
            <span
              aria-hidden
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-vivid-blue text-xl text-white md:size-12"
            >
              {i + 1}
            </span>
            <span>{s.title}</span>
          </h3>
          <div className="mt-4 space-y-4 text-base md:text-lg">{s.body}</div>
        </li>
      ))}
    </ol>
  );
}

const faq = [
  {
    q: "What is Home Designer",
    a: "A free app that lives inside Claude. You give it a floor plan, it furnishes the apartment with real furniture, shows photo-real rooms made with Nano Banana 3, lets you swap any piece and films a video tour.",
  },
  {
    q: "How much does it cost",
    a: "The app is free. Pictures and videos are made through your own Higgsfield account and cost Higgsfield credits. The app shows the price on every button, and nothing is charged before you press. Requests to Claude count toward your Claude plan.",
  },
  {
    q: "I do not see Install as app",
    a: "Update the Claude desktop app first: Settings, then Check for Updates. Then press the three dots above the app and open Details. It does not work in the browser or on a phone. The feature is in beta and comes to accounts step by step.",
  },
  {
    q: "Can I build my own app like this",
    a: "Yes. Copy the prompt on this page into Claude, attach your own floor plan and tell Claude your budget in Higgsfield credits. Change the app name, the shops and the style to make it yours.",
  },
];

export default function HomeDesignerPage() {
  return (
    <ResourcePageShell
      slug="home-designer"
      eyebrow="Free app + prompt"
      title="Home Designer: an AI interior design app made with Claude"
      subhead="An interior design app I built with Claude and Nano Banana 3. Follow five steps to install it on your computer. Or copy my prompt at the bottom and build your own."
      steps={steps.map((s) => ({ title: s.title, content: s.body }))}
      beforeSetup={
        <div className="mx-auto max-w-4xl px-6 pb-14 md:pb-16">
          <Figure
            src="/home-designer/living-room.webp"
            alt="A sunlit living room with a cream modular sofa, a chrome arc floor lamp, a rust velvet armchair and a round dining table, furnished by the Home Designer app"
            caption="My own apartment, furnished by the app. Every piece is real furniture you can buy."
          />
        </div>
      }
      setupContent={<BigSteps />}
      howTo={{
        name: "Install Home Designer as an app in Claude",
        description:
          "Get Higgsfield, open the Claude desktop app, paste one message, press Install as app and open Home Designer.",
        steps: steps.map((s) => ({ name: s.title, text: s.title })),
      }}
      faq={faq}
      guide={
        <Guide>
          <GuideSection title="Build your own with one prompt">
            <Answer>
              This is the prompt from the video, word for word. Paste it into Claude, attach your floor
              plan and tell Claude your budget in Higgsfield credits.
            </Answer>
            <Paste label="The prompt" text={PROMPT} />
          </GuideSection>
        </Guide>
      }
      jsonLd={{
        title: "Home Designer: AI Interior Design App Made with Claude and Nano Banana 3 (Free Prompt)",
        description:
          "Install a free AI interior design app in Claude, or copy the one prompt that builds it. It furnishes a floor plan with real furniture using Nano Banana 3 and films a video tour through Higgsfield MCP.",
        url: "https://www.oleg.ae/home-designer",
        datePublished: "2026-12-14",
        dateModified: "2026-12-14",
      }}
      boldaneCredit
    />
  );
}
