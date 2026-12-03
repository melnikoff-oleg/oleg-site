import type { ReactNode } from "react";
import { ResourcePageShell } from "@/components/resource-page-shell";
import { CopyButton } from "@/components/copy-button";
import { LazyVideo } from "@/components/lazy-video";
import { Answer, Block, Callout, Guide, GuideSection, GuideSteps, Out, Stats } from "@/components/guide";
import { CHARACTER, FINAL_AD, FIRST_VIDEO, SCENE, TUB, VOICE_DETAILS, VOICE_SCRIPT } from "./prompts";

// The free page behind Oleg's video about making an AI video ad with MAGI-2 on Higgsfield
// (2026-12-03, sponsored by Higgsfield). It hands over the seven prompts from the video, word for
// word (./prompts.ts), in the order he used them. MONO is a protein brand he made up for the video.
// The clip is the ad the final prompt made on camera (960x540 re-encode, public/magi-2/).

const HIGGSFIELD = "https://higgsfield.ai/s/make-your-first-ai-video-magi-2-oleg-melnikov-tsihKE";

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
    title: "Product image: the protein tub",
    body: (
      <div>
        <Do>
          <Step>
            Open <Out href={HIGGSFIELD}>Higgsfield</Out> and go to the <K>Image</K> tab
          </Step>
          <Step>Upload your logo and attach it as the reference</Step>
          <Step>Paste the prompt and press Generate. One image cost me 1.5 credits</Step>
        </Do>
        <Paste label="Prompt for the product image" text={TUB} />
      </div>
    ),
  },
  {
    title: "First video: a scoop of powder into milk",
    body: (
      <div>
        <Do>
          <Step>
            Go to the <K>Video</K> tab and attach the image of the tub as the reference
          </Step>
          <Step>
            Pick <K>MAGI-2</K> as the model and set 5 seconds
          </Step>
          <Step>
            Paste the prompt. <K>@Image 1</K> in it points at the attached image. 5 seconds cost me 12.5
            credits
          </Step>
        </Do>
        <Paste label="Prompt for the first video" text={FIRST_VIDEO} />
      </div>
    ),
  },
  {
    title: "Voiceover",
    body: (
      <div>
        <Do>
          <Step>
            Go to the <K>Audio</K> tab and pick voiceover
          </Step>
          <Step>Paste the script, then the voice details. I left the model on Seed Audio 1.0</Step>
          <Step>Generate. It cost me 0.5 credits and took under 10 seconds</Step>
        </Do>
        <Paste label="Script" text={VOICE_SCRIPT} />
        <Paste label="Voice details" text={VOICE_DETAILS} />
      </div>
    ),
  },
  {
    title: "Scene: a rooftop gym in Dubai",
    body: (
      <div>
        <Do>
          <Step>
            Open <K>Cinema Studio</K> from the Video menu and create a new project
          </Step>
          <Step>
            Choose <K>Image</K>, then <K>Cinematic Locations</K>
          </Step>
          <Step>Paste the prompt. You get four options. Press like on the one you want to keep</Step>
        </Do>
        <Paste label="Prompt for the scene" text={SCENE} />
      </div>
    ),
  },
  {
    title: "Character",
    body: (
      <div>
        <Do>
          <Step>
            In the same project switch to <K>AI Cast</K>
          </Step>
          <Step>Paste the prompt and generate. Pick the option you like the most</Step>
          <Step>If one option comes out wrong, run it again. That is normal</Step>
        </Do>
        <Paste label="Prompt for the character" text={CHARACTER} />
      </div>
    ),
  },
  {
    title: "The final 10-second ad",
    body: (
      <div>
        <Do>
          <Step>
            In the project choose <K>Video</K> and attach four images in this order: the man, the scene,
            the tub, the shaker
          </Step>
          <Step>
            Set <K>MAGI-2</K>, 16:9, 1080p, 10 seconds, one option
          </Step>
          <Step>Paste the prompt and generate. It cost me 25 credits and took about 2 minutes</Step>
        </Do>
        <Paste label="Prompt for the final ad" text={FINAL_AD} />
        <Callout title="The order of the images matters">
          <p>
            The prompt calls the man <K>@Image 1</K>, the gym <K>@Image 2</K>, the tub <K>@Image 3</K> and
            the shaker <K>@Image 4</K>. Attach them in that order, or change the numbers in the prompt.
          </p>
        </Callout>
      </div>
    ),
  },
];

const faq = [
  {
    q: "What is MAGI-2",
    a: "MAGI-2 is a video generation model on Higgsfield. In my video a 5-second clip cost 12.5 credits and a 10-second clip cost 25 credits.",
  },
  {
    q: "How much did the whole ad cost",
    a: "About 30 credits on Higgsfield for the final ad and its images, which is less than $1 on the Plus plan I use. The 10-second video took 25 of them.",
  },
  {
    q: "Can I use these prompts for my own product",
    a: "Yes. Swap the brand name, the product and the words on the label in the first prompt, then change the scene and the character to fit your brand. Keep the structure: three shots with times, the references by number, and the line about the label staying sharp.",
  },
  {
    q: "Where does the shaker image come from",
    a: "The shaker is a picture I uploaded. I did not generate it in the video, so there is no prompt for it. Any clean photo of your own product works the same way.",
  },
  {
    q: "Is MONO a real brand",
    a: "No. I made it up for the video so I could show the whole process on a product with a logo and a label.",
  },
];

export default function Magi2PromptsPage() {
  return (
    <ResourcePageShell
      slug="magi-2-prompts"
      eyebrow="Free prompts"
      title="MAGI-2 prompts: make an AI video ad on Higgsfield"
      subhead="All 7 prompts from my video, in the order I used them: the product image, the first video, the voiceover, the scene, the character and the final 10-second ad. Copy them and swap in your own product."
      steps={steps.map((s) => ({ title: s.title, content: s.body }))}
      setupContent={<GuideSteps steps={steps} />}
      howTo={{
        name: "Make a 10-second AI video ad with MAGI-2 on Higgsfield",
        description:
          "Generate a product image from a logo, test a first video, make a voiceover, then build the scene, the character and the final 10-second ad in Cinema Studio with MAGI-2.",
        steps: steps.map((s) => ({ name: s.title, text: s.title })),
      }}
      faq={faq}
      guide={
        <Guide>
          <GuideSection title="What these prompts make">
            <Answer>
              A 10-second ad for a protein brand with three shots, one man, one scene and a voice. This is
              the one the last prompt made while I filmed.
            </Answer>
            <div className="mt-5 overflow-hidden rounded-xl border border-hairline bg-navy-raised">
              <LazyVideo
                src="/magi-2/final-ad.mp4"
                poster="/magi-2/final-ad-poster.webp"
                aspectRatio="16 / 9"
                controls
                className="block h-auto w-full"
              />
            </div>
            <Stats
              items={[
                { value: "7", label: "Prompts to copy" },
                { value: "10 sec", label: "Final ad" },
                { value: "25", label: "Credits for the final video" },
                { value: "< $1", label: "For the whole ad" },
              ]}
            />
          </GuideSection>

          <GuideSection title="Where to run them">
            <Answer>
              I made everything on Higgsfield, who sponsored the video. All the models from the video are in
              one place there.
            </Answer>
            <p>
              <Out href={HIGGSFIELD}>Sign up on Higgsfield with my link</Out>. It gives a discount of up to
              43%. I use the Plus plan.
            </p>
          </GuideSection>
        </Guide>
      }
      jsonLd={{
        title: "MAGI-2 Prompts: Make an AI Video Ad on Higgsfield (All 7 Prompts, Free)",
        description:
          "The seven prompts from my MAGI-2 tutorial, word for word: product image, first video, voiceover, scene, character and the final 10-second AI video ad made on Higgsfield.",
        url: "https://www.oleg.ae/magi-2-prompts",
        datePublished: "2026-12-03",
        dateModified: "2026-12-03",
      }}
      boldaneCredit
    />
  );
}
