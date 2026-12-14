import type { ReactNode } from "react";
import { ResourcePageShell } from "@/components/resource-page-shell";
import { CopyButton } from "@/components/copy-button";
import { Answer, Block, Figure, Guide, GuideSection, GuideSteps, Out } from "@/components/guide";
import { PROMPT } from "./prompt";

// The free page behind Oleg's Home Designer video (2026-12-14, sponsored by Higgsfield): an
// interior design app he built with Claude and Nano Banana 3, published as a Claude artifact.
// Two things here: how to install his app in Claude (Install as app), and the prompt that builds
// a similar one, word for word (./prompt.ts). The picture is a room the app made of his own flat.

const APP = "https://claude.ai/artifact/FL2QoMdUggvyU9UJbgeyGP";
const HIGGSFIELD = "https://higgsfield.ai/ab/qavjcb";
const MCP = "https://mcp.higgsfield.ai/mcp";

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

const steps: { title: string; body: ReactNode }[] = [
  {
    title: "Update the Claude desktop app",
    body: (
      <Do>
        <Step>
          You need <Out href="https://claude.com/download">Claude for Mac or Windows</Out>. It does not
          work in the browser
        </Step>
        <Step>
          Open the <K>Claude</K> menu and press <K>Check for Updates</K>
        </Step>
      </Do>
    ),
  },
  {
    title: "Connect Higgsfield",
    body: (
      <div>
        <Do>
          <Step>
            Higgsfield makes every picture and video in the app. Make an account at{" "}
            <Out href={HIGGSFIELD}>higgsfield.ai</Out> and pick a plan with credits
          </Step>
          <Step>
            In Claude open <K>Settings</K>, then <K>Connectors</K>, and add Higgsfield. If it is not in
            the list, add a custom connector with this address
          </Step>
        </Do>
        <Paste label="Connector address" text={MCP} />
      </div>
    ),
  },
  {
    title: "Open my app in Claude",
    body: (
      <div>
        <Do>
          <Step>Open this link in the Claude desktop app, in the main window</Step>
        </Do>
        <Paste label="The app" text={APP} />
      </div>
    ),
  },
  {
    title: "Install it as an app",
    body: (
      <Do>
        <Step>
          Click the name of the artifact at the top, or right-click the artifact, and choose{" "}
          <K>Install as app</K>
        </Step>
        <Step>
          If it is not there, look inside <K>Details</K> in the same menu, or in the <K>Share</K> menu
        </Step>
        <Step>
          Press <K>Install</K>. The app gets its own icon and its own window
        </Step>
      </Do>
    ),
  },
  {
    title: "Open it and design a room",
    body: (
      <Do>
        <Step>
          Find the app in Claude under <K>File</K>, then <K>Apps</K>. You can remove it there too
        </Step>
        <Step>It opens with my apartment already furnished. Press Swap on any piece to change it</Step>
        <Step>
          The first time it makes a picture, Claude asks for your OK. Every button shows the price in
          Higgsfield credits before you press
        </Step>
      </Do>
    ),
  },
];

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
    a: "Update the Claude desktop app first. Open the link in the main window, not in the browser. Then click the artifact's name and look in that menu, in Details and in the Share menu. The feature is in beta and comes to accounts step by step.",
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
      subhead="I built an interior design studio with Claude and Nano Banana 3. Install my app in Claude in two minutes, or copy the one prompt and build your own."
      repoCta={{ href: APP, label: "Open the app" }}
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
      setupContent={<GuideSteps steps={steps} />}
      howTo={{
        name: "Install Home Designer as an app in Claude",
        description:
          "Update the Claude desktop app, connect Higgsfield, open the app link in Claude and choose Install as app.",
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
