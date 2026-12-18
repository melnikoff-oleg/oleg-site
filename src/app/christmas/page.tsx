import type { Metadata } from "next";
import Image from "next/image";
import { ResourceFooter } from "@/components/resource-footer";
import { MathLab, PromptLab, Evidence } from "./lab";
import sources from "./sources.json";
import type { ReactNode } from "react";
const title = "How Joshua sold $560K in AI Christmas films";
const description =
  "Follow the ad, try the math and copy 56 prompts from my Higgsfield rebuild. Includes the public sales board and Joshua’s original posts.";
const url = "https://www.oleg.ae/christmas";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  keywords: [
    "AI Christmas films",
    "Higgsfield",
    "Meta ads",
    "Joshua",
    "TrustMRR",
  ],
  openGraph: {
    title,
    description,
    type: "article",
    url,
    publishedTime: "2026-12-18T00:00:00Z",
  },
  twitter: { card: "summary_large_image", title, description },
};
const by = (id: string) => sources.find((s) => s.key === id)!.url;
function Ref({ id, children }: { id: string; children: ReactNode }) {
  return (
    <a
      className="underline decoration-vivid-blue underline-offset-4 hover:text-white"
      href={by(id)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
function Part({
  n,
  id,
  name,
  children,
}: {
  n: string;
  id: string;
  name: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="mt-14 scroll-mt-8 space-y-5 border-t border-hairline pt-10"
    >
      <p className="text-sm uppercase tracking-widest text-silver-muted">{n}</p>
      <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl">
        {name}
      </h2>
      {children}
    </section>
  );
}
export default function Page() {
  return (
    <>
      <main className="mx-auto max-w-4xl px-5 pb-6 text-lg leading-relaxed tracking-[0.01em] [overflow-wrap:anywhere] sm:px-8">
        <nav className="mb-12 flex items-center justify-between border-b border-hairline py-5 text-sm">
          <a href="/" className="font-display text-lg font-semibold text-white">
            Oleg Melnikov
          </a>
          <a
            className="rounded-full border border-hairline px-4 py-3 hover:border-vivid-blue"
            href="#prompts"
          >
            Copy prompts ↓
          </a>
        </nav>
        <p className="text-sm uppercase tracking-widest text-silver-muted">
          Case study &nbsp; / &nbsp; Dec 18, 2026
        </p>
        <h1 className="my-5 max-w-3xl font-display text-5xl font-semibold leading-[1.1] tracking-tight text-white sm:text-7xl">
          How Joshua sold <span className="text-[#91b8ff]">$560K</span> in AI
          Christmas films
        </h1>
        <p className="max-w-2xl text-xl">
          A buyer shares a photo and a memory. A couple gets a movie about how
          they met. I followed the ad and made my own version.
        </p>
        <div className="mb-10 mt-7 flex flex-wrap gap-3">
          {[
            ["#shop", "Follow the ad"],
            ["#math", "Test your costs"],
            ["#prompts", "56 prompts"],
            ["#sources", "All sources"],
          ].map(([href, t], i) => (
            <a
              key={href}
              href={href}
              className={
                "rounded-full border border-hairline px-5 py-3 text-base font-semibold text-white hover:border-vivid-blue " +
                (!i ? "bg-vivid-blue" : "")
              }
            >
              {t}
            </a>
          ))}
        </div>
        <figure>
          <a
            href={by("film")}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block overflow-hidden rounded-2xl"
          >
            <Image
              src="/christmas/sample.jpg"
              alt="Sabine and Karlheinz in the store’s sample film"
              width={1280}
              height={720}
              priority
              unoptimized
              className="w-full"
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-navy px-4 py-2 text-sm text-white">
              ▶ Play the original · 1:14
            </span>
          </a>
          <figcaption className="mt-2 text-sm text-silver-muted">
            Sample by <Ref id="lp">Unser Weihnachtsfilm</Ref>. Opens the shop’s
            own video.
          </figcaption>
        </figure>
        <Part id="proof" n="The evidence" name="How much did buyers pay?">
          <p>
            The <Ref id="rank">contest board</Ref> shows $560,454 for Nov 16 to
            Dec 16. It marks Joshua’s row “Sync pending.”{" "}
            <Ref id="mrr">TrustMRR</Ref> checks payments. The judges are still
            checking costs. We don’t know his final profit.
          </p>
          <div className="space-y-3 rounded-2xl bg-navy-raised p-5 sm:p-7">
            <p className="mb-5 text-sm text-silver-muted">
              Sales so far · Tap any row for the source
            </p>
            {(
              [
                ["Dec 8", 72000, "marc72"],
                ["Dec 11", 203115, "j203"],
                ["Dec 12", 259000, "marc259"],
                ["Dec 13", 364480, "calc"],
                ["Dec 16", 560454, "rank"],
              ] as const
            ).map(([date, num, key]) => (
              <a
                href={by(key)}
                key={key}
                target="_blank"
                rel="noopener noreferrer"
                className="grid min-h-11 grid-cols-[54px_1fr_94px] items-center gap-3 text-sm sm:text-base"
              >
                <span>{date}</span>
                <span
                  style={{ width: (100 * num) / 560454 + "%" }}
                  className="block h-6 rounded-r-md bg-vivid-blue"
                />
                <span className="text-right tabular-nums text-white">
                  ${num.toLocaleString("en-US")} ↗
                </span>
              </a>
            ))}
          </div>
          <p className="text-base">
            Each bar includes earlier sales. Dec 8 and 12 are rounded. The last
            bar uses the Dec 18 snapshot of the Dec 16 cutoff.
          </p>
          <details>
            <summary className="cursor-pointer font-semibold">
              See the saved board and contest rules
            </summary>
            <a href="/christmas/board.jpg">
              <Image
                src="/christmas/board.jpg"
                unoptimized
                width={1944}
                height={1256}
                alt="The contest board puts @joshiii999 first by sales with sync pending"
                className="my-4 w-full rounded-xl"
              />
            </a>
            <p>
              Marc Lou, Jack Friks and Higgsfield ran a{" "}
              <Ref id="game">30-day contest</Ref>. Builders started fresh. The{" "}
              <Ref id="rules">cash prizes</Ref> total $150,000. Profit sets the
              final order.
            </p>
          </details>
        </Part>
        <Part n="01 / The shop" id="shop" name="From a gift box to a checkout">
          <p>
            <Ref id="meta">One German ad</Ref> put a couple on a box of sweets.
            It offered a free film poster. Order by Dec 22 to get the movie by
            Christmas Eve. The <Ref id="library">public ad library</Ref> shows
            the ads. It can’t tell us which one sold the most.
          </p>
          <ol className="grid gap-4 sm:grid-cols-3">
            {[
              [
                "Pick a person",
                "The ad opened a 20-step quiz. Our first taps picked a partner, Christmas and years together.",
              ],
              [
                "See the gift",
                "Add photos and a memory. See your own poster before paying.",
              ],
              [
                "Get the movie",
                "The store promises the film within 24 hours of script approval.",
              ],
            ].map(([a, b], i) => (
              <li className="rounded-xl bg-navy-raised p-5" key={a}>
                <b className="font-display font-semibold text-white">
                  {i + 1}. {a}
                </b>
                <p className="mt-2 text-base">{b}</p>
              </li>
            ))}
          </ol>
          <p>
            <Ref id="quiz">Try the quiz</Ref> on a phone. In{" "}
            <Ref id="mobile">6,261 purchases</Ref>, Joshua says 94% used phones.
            Half paid within 14 minutes. We don’t know how many visitors left.
          </p>
          <p>
            The <Ref id="lp">shop</Ref> lists €39.90 for 90 seconds, €54.90 for
            two minutes and €59.90 for three. Another minute costs just €5 at
            the top. A song adds €23.90. The sales mix is private.
          </p>
        </Part>
        <Part n="02 / The ads" id="math" name="What can you pay for a buyer?">
          <p>
            Joshua reports <Ref id="first">$567 spent and $331 back</Ref> over
            two days. That’s a $236 gap before delivery costs. A{" "}
            <Ref id="budget">$50 daily setting</Ref> applied to one group of
            ads.
          </p>
          <p>
            He used <Ref id="market">one campaign per country</Ref>. Each group
            tested <Ref id="group">one idea with 3 to 5 ads</Ref>. He tried
            local words like <Ref id="swiss">Swiss German</Ref>. On Dec 11 he
            reported <Ref id="breadth">589 ads across 22 countries</Ref>.
          </p>
          <p>
            Count sales. Two ads can get{" "}
            <Ref id="cheap">equally cheap clicks</Ref> and bring home very
            different sums. Try the made-up example below in US dollars. Put
            your own numbers in.
          </p>
          <MathLab />
          <p>
            Divide total ad spend by paid orders to get ad cost per sale.
            Include failed renders. Keep cash for work you owe before{" "}
            <Ref id="credit">payouts arrive</Ref>. Give{" "}
            <Ref id="control">one person</Ref> the spending controls.
          </p>
        </Part>
        <Part
          n="03 / My rebuild"
          id="prompts"
          name="Make a story in five clips"
        >
          <p>
            Joshua mentioned <Ref id="adtools">Higgsfield for ads</Ref>.{" "}
            <Ref id="tools">Marc says</Ref> the shop made its films elsewhere.
            These are my own prompts. Use photos you have permission to use.
          </p>
          <ol className="list-decimal space-y-3 pl-6">
            <li>
              Ask what they first said. Bring it back at the end. Record the
              full story with Seed Audio 1.5 in <Ref id="ha">Audio</Ref>.
            </li>
            <li>
              Make one picture per shot in <Ref id="hi">Nano Banana 3</Ref>.
              Keep the faces and coats steady. Leave room above them for names.
            </li>
            <li>
              Pass each group of stills to <Ref id="hv">Happy Wan</Ref> in
              order. Use 16:9, 1080p and sound off. My first film used 18
              pictures and five clips.
            </li>
            <li>
              Cut 77 seconds down to 74. Add the voice, quiet music and names.
              Check faces, hands and spelling. Watch on a phone.
            </li>
          </ol>
          <p>
            <Ref id="hf">Open Higgsfield</Ref> &nbsp;·&nbsp;{" "}
            <a
              href="/christmas/prompts.txt"
              download
              className="underline underline-offset-4"
            >
              Download all 56 prompts
            </a>
          </p>
          <PromptLab />
        </Part>
        <Part n="Field notes" id="sources" name="Check the original posts">
          <p>
            Search the links below. A post tells us what someone said. The
            payment board checks the sales figure. Ad results and prices can
            change.
          </p>
          <Evidence />
        </Part>
      </main>
      <ResourceFooter currentSlug="christmas" />
    </>
  );
}
