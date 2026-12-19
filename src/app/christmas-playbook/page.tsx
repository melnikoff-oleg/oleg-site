import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PlaybookForm } from "./form";

const title = "How one founder sold $500K of AI Christmas films";
const description =
  "A free PDF on how one founder sold over $500K of personalised AI Christmas films in about a month, with his offer, ads, stack and the 56 prompts I used to rebuild the film.";
const url = "https://www.oleg.ae/christmas-playbook";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: { index: false, follow: true },
  openGraph: { title, description, url, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const inside = [
  "His offer: the landing page, the 20-step quiz, prices and add-ons, translated into English",
  "His ads: the creatives that ran longest and the rules he posted himself",
  "His stack: what the site runs on, how payments work and what it costs",
  "All 56 prompts I used to rebuild the film in Higgsfield",
];

export default function ChristmasPlaybook() {
  return (
    <div className="flex min-h-svh flex-col bg-navy font-body text-silver">
      <header className="border-b border-hairline">
        <div className="mx-auto flex h-12 max-w-6xl items-center px-4 min-[375px]:h-14 min-[375px]:px-5 sm:h-16 sm:px-6 lg:px-8">
          <a
            href="/"
            className="brand-wordmark font-display text-lg font-semibold tracking-tight sm:text-xl"
          >
            Oleg Melnikov
          </a>
        </div>
      </header>
      <main
        id="main"
        className="relative flex flex-1 items-center bg-[radial-gradient(ellipse_55%_45%_at_30%_25%,rgba(40,99,240,0.10),transparent)]"
      >
        <div
          aria-hidden
          className="bg-dotgrid pointer-events-none absolute inset-0 opacity-50"
        />
        <div className="relative mx-auto grid w-full max-w-xl gap-4 px-4 py-4 min-[375px]:gap-5 min-[375px]:px-5 min-[375px]:py-5 sm:gap-7 sm:px-6 sm:py-10 lg:max-w-6xl lg:grid-cols-[1.1fr_1fr] lg:gap-x-16 lg:px-8 lg:py-14">
          <section>
            <h1 className="text-metallic font-display text-[clamp(1.75rem,8vw,2.25rem)] font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              How one founder sold $500K of AI Christmas films in a month
            </h1>
            <p className="mt-3 text-base leading-normal text-silver sm:mt-6 sm:text-lg">
              I went through his whole store, his ads and his posts, rebuilt the
              film myself and put it all in one PDF.
            </p>
          </section>
          <div className="surface-card glow-blue min-w-0 self-center p-1.5 sm:p-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <PlaybookForm />
          </div>
          <section>
            <figure>
              <Image
                src="/christmas-playbook/still.webp"
                alt="A couple walking through a snowy village, a frame from my rebuild of the film"
                width={1120}
                height={630}
                unoptimized
                className="w-full rounded-2xl border border-hairline"
              />
              <figcaption className="mt-2 text-sm text-silver-muted">
                A frame from my rebuild of the film.
              </figcaption>
            </figure>
            <h2 className="mt-7 font-display text-xl font-semibold text-silver">
              What&rsquo;s inside
            </h2>
            <ul className="mt-4 grid gap-3">
              {inside.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
                  <Check
                    aria-hidden
                    className="mt-0.5 size-5 shrink-0 text-[#91b8ff]"
                    strokeWidth={2.5}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-silver-muted">
              He ran 589 ads in 22 countries in three weeks. Half of his buyers
              paid within 14 minutes of the click, and almost all of them were
              on a phone.
            </p>
          </section>
        </div>
      </main>
      <footer className="border-t border-hairline py-5 text-center text-sm text-silver-muted">
        &copy; {new Date().getFullYear()} Oleg Melnikov
      </footer>
    </div>
  );
}
