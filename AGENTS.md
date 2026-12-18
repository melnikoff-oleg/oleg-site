# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

---

## What This Is

This is the workspace for **Oleg Melnikov's personal landing page** — a one-pager website that quickly communicates who Oleg is to the public world: his story, expertise, what he offers, and how to connect.

**Repo:** `oleg-site` (github.com/melnikoff-oleg/oleg-site) — renamed 2026-07-06 from `oleeeg-landing` (GitHub, Vercel project, local folder, package name). No Inngest in this project, so the rename had no async-jobs implications.

**Oleg** is an AI software entrepreneur with 5 years in AI. Former big tech (Yandex, JetBrains) and hedge fund (Amsterdam). Now runs Boldane (boldane.com — premium personal branding that helps founders with real expertise become known and trusted; $2K/mo) and a growing YouTube channel (19K+ subs, AI for marketing tutorials). Core idea: bridging media and software so people with real stories become known. Not positioned as "an AI tool" or "fully automated"; AI is a capability under the hood, not the pitch.

**This file (AGENTS.md) is the foundation.** It is automatically loaded at the start of every session. Keep it current — it is the single source of truth for how Codex should understand and operate within this workspace.

---

## The Codex-User Relationship

Codex operates as an **agent assistant** with access to the workspace folders, context files, commands, and outputs. The relationship is:

- **User**: Defines goals, provides context about their role/function, and directs work through commands
- **Codex**: Reads context, understands the user's objectives, executes commands, produces outputs, and maintains workspace consistency

Codex should always orient itself through `/prime` at session start, then act with full awareness of who the user is, what they're trying to achieve, and how this workspace supports that.

---

## Workspace Structure

```
.
├── AGENTS.md              # This file — core context, always loaded
├── .Codex/
│   └── commands/          # Slash commands Codex can execute
│       ├── prime.md       # /prime — session initialization
│       ├── create-plan.md  # /create-plan — create implementation plans
│       ├── implement.md   # /implement — execute plans
│       └── scrape-video.md # /scrape-video — YouTube URL → full MD file
├── context/               # Background context about the user and project
│                          # (User should populate with role, goals, strategies)
├── plans/                 # Implementation plans created by /create-plan
├── outputs/               # Work products and deliverables
├── reference/             # Templates, examples, reusable patterns
└── scripts/               # Automation scripts (if applicable)
```

**Key directories:**

| Directory    | Purpose                                                                             |
| ------------ | ----------------------------------------------------------------------------------- |
| `context/`   | Who the user is, their role, current priorities, strategies. Read by `/prime`.      |
| `plans/`     | Detailed implementation plans. Created by `/create-plan`, executed by `/implement`. |
| `outputs/`   | Deliverables, analyses, reports, and work products.                                 |
| `reference/` | Helpful docs, templates and patterns to assist in various workflows.                |
| `scripts/`   | Any automation or tooling scripts.                                                  |

---

## Commands

### /prime

**Purpose:** Initialize a new session with full context awareness.

Run this at the start of every session. Codex will:

1. Read AGENTS.md and context files
2. Summarize understanding of the user, workspace, and goals
3. Confirm readiness to assist

### /create-plan [request]

**Purpose:** Create a detailed implementation plan before making changes.

Use when adding new functionality, commands, scripts, or making structural changes. Produces a thorough plan document in `plans/` that captures context, rationale, and step-by-step tasks.

Example: `/create-plan add a competitor analysis command`

### /implement [plan-path]

**Purpose:** Execute a plan created by /create-plan.

Reads the plan, executes each step in order, validates the work, and updates the plan status.

Example: `/implement plans/2026-01-28-competitor-analysis-command.md`

### /scrape-video [youtube-url]

**Purpose:** Scrape a YouTube video's metadata and transcript, then save as a clean markdown file.

Uses two Apify actors in parallel:
- `pintostudio/youtube-transcript-scraper` — full transcript
- `streamers/youtube-scraper` — title, views, likes, duration, description, etc.

Produces a single MD file in `outputs/video-{slug}.md` with metadata table, description, timestamps, links, and cleaned transcript.

Requires `APIFY_KEY` in `.env`.

Example: `/scrape-video https://youtu.be/JQQhT0edXXw`

---

## Critical Instruction: Maintain This File

**Whenever Codex makes changes to the workspace, Codex MUST consider whether AGENTS.md needs updating.**

After any change — adding commands, scripts, workflows, or modifying structure — ask:

1. Does this change add new functionality users need to know about?
2. Does it modify the workspace structure documented above?
3. Should a new command be listed?
4. Does context/ need new files to capture this?

If yes to any, update the relevant sections. This file must always reflect the current state of the workspace so future sessions have accurate context.

**Examples of changes requiring AGENTS.md updates:**

- Adding a new slash command → add to Commands section
- Creating a new output type → document in Workspace Structure or create a section
- Adding a script → document its purpose and usage
- Changing workflow patterns → update relevant documentation

---

## Landing Page Goals

This site should convey:

- **Who Oleg is** -- AI software entrepreneur, 5 years in AI, big tech + hedge fund background, math olympiad winner
- **The arc** -- Built AI in big tech and as an entrepreneur; now focused on AI systems for marketing
- **What he offers** -- Boldane (premium personal branding for founders with real expertise), YouTube (AI for marketing tutorials), Skool community
- **Social proof** -- 2.5M+ client views, Mike Kamo, $60K generated by a client in the first 30 days, 19K YouTube subs, 650K+ YouTube views, math/CS credentials
- **How to connect** -- YouTube (@Oleg-Melnikov), LinkedIn (/olegdoes), Instagram (@olegdoes), Telegram (t.me/olegdoes), email (oleg@boldane.com), boldane.com

Key references in the main repo (`/Users/olegmelnikov/Desktop/Software Projects/oleeeg`) contain deeper context if needed.

---

## SEO

Ongoing goal: optimize the site for search around keywords like **"AI systems for marketing"**, **"Codex"**, **"Codex for marketing"**.

**Done:**
- Sitemap (`src/app/sitemap.ts`) + robots.txt (`src/app/robots.ts`)
- Keyword-rich meta tags (title, description, keywords, OG, Twitter cards) on all pages
- Proper heading hierarchy (`h1` → `h2`) across all sections
- Plausible analytics (`src/components/plausible.tsx`, domain: oleg.ae, `outboundLinks: true` since 2026-07-06 so clicks to boldane.com/GitHub/Calendly are measurable; the event is "Outbound Link: Click" — add it as a goal in the Plausible dashboard to see it there. Stats API queryable with the key in the boldane-site repo's `.env`)

**Still to do:**
- Open Graph images (branded preview for social shares)
- Structured data / JSON-LD (Person schema)
- Internal linking (resource pages are interlinked via `ResourceFooter`; the homepage deliberately links to NO resource pages since 2026-07-09 — Oleg wants it to end on "cheers, oleg" — so any homepage → resource linking would need a different, subtle form if ever revisited)
- Performance audit (Lighthouse, image optimization)
- More content pages (each YouTube video = a potential resource page targeting keywords)
- Google Search Console verification (blocked for now, revisit later)

---

## Session Workflow

1. **Start**: Run `/prime` to load context
2. **Work**: Use commands or direct Codex with tasks
3. **Plan changes**: Use `/create-plan` before significant additions
4. **Execute**: Use `/implement` to execute plans
5. **Maintain**: Codex updates AGENTS.md and context/ as the workspace evolves

---

## Tech Stack

- **Framework:** Next.js 15 + React 19 + TypeScript
- **Styling:** Tailwind CSS 4 (tokens in `@theme inline` inside `globals.css`, no `tailwind.config`)
- **UI primitives:** `src/components/ui/{button,card}.tsx` (`class-variance-authority` + `@radix-ui/react-slot`, merged via `cn()` in `src/lib/utils.ts`)
- **Animations:** Framer Motion
- **Tests:** Playwright (`@playwright/test` + `@axe-core/playwright`), see Testing below
- **Deployment target:** Vercel

### Design System (Boldane-aligned)

The site shares boldane.com's visual identity (premium dark navy). Source of truth: `src/app/globals.css`.

- **Colors (tokens):** `navy` `#020b18` (page bg), `navy-raised` `#07142a`, `vivid-blue` `#2863f0` (accent/CTA), `silver` `#d0d6e0` (primary text), `silver-muted` `#8a93a3` (secondary text), `hairline` `rgba(208,214,224,0.1)` (all borders/dividers). Use these tokens, never `zinc-*` / `bg-white/*` / pure black.
- **Fonts (`next/font/google`, since 2026-10-23):** **Wix Madefor**, Oleg's final brand font ("F18", picked after testing 20 font systems on his real banner, sites and posts). The **Display** cut sets titles (`font-display`), the **Text** cut everything else (`font-body`; `font-sans` resolves to it too). Loaded in `src/app/layout.tsx` as `--font-wix-display` / `--font-wix-text`; two variable files, which keeps perf-budget test 83 at two font files. DM Sans and Space Grotesk are gone (Inter went earlier).
- **Type rules (2026-10-23, from Oleg's TYPOGRAPHY.md in the MS repo, `projects/accounts/oleg_melnikov/style/`):** two weights only, `font-normal` 400 for text and `font-semibold` 600 for titles, buttons and emphasis (no `font-medium`/`font-bold`/`font-light`). Every title is `font-display font-semibold`; paragraphs never use `font-display`. Spacing goes the opposite way to size: titles `tracking-tight`, big titles `leading-[1.1]` and mid ones `leading-[1.15]`; text +0.01em with 1.5 to 1.6 lines (`.prose-guide` is 1.6); bold small text (buttons, labels) +0.02em; caps keep their own wide tracking (`.eyebrow`). The defaults live in `globals.css` (`@layer base` rules plus `--text-*--line-height` overrides), so new markup gets them for free and any `tracking-*`/`leading-*` utility still wins. `.text-metallic` carries `padding-bottom: .12em; margin-bottom: -.12em`, because gradient text is painted only inside its box and tight title lines would cut off the last line's descenders. OG cards (`src/lib/seo/og.tsx`) read fixed-weight Latin cuts from `src/lib/seo/fonts/` (ImageResponse cannot read variable fonts; nothing is fetched at build).
- **What keeps its own type on purpose:** platform replicas (the YouTube cards in Roboto, the X cards in the Apple system stack, the LinkedIn-style feeds), Newsreader for verbatim quotes on the filmed pages, the chalkboard decks on the filmed pages (Nunito + Comic Neue, frozen to match the videos), and the client documents served as raw HTML (`/ubernatural`, `/linkedin-weekends`, `/for-laura`) plus `/wasl-rebrand` (Instrument Serif). The filmed pages' brand text (headlines, labels, receipts walls) is Wix Madefor via the root layout's variables; **the vault port scripts still emit DM Sans `@font-face` rules and `--display: 'DM Sans'`, so after any re-port, point `--display`/`--body` back at `var(--font-wix-display)`/`var(--font-wix-text)` and drop those `@font-face` lines.**
- **Riemann guide font delivery (2026-11-07):** `/claude-riemann-hypothesis` uses `next/font/local` with official, unmodified Nunito variable TTF (600/800/900) and Comic Neue Bold TTF (700). This avoids Next 15’s Google font loader failing on extensionless remote font URLs during production builds. Pinned source URLs, SHA-256 hashes and original OFL licenses are in `src/app/claude-riemann-hypothesis/fonts/`. Keep its CSS variables, `display: "swap"`, `preload: false`, and `FontKickoff` intact; the root Wix fonts stay unchanged.
- **Signature classes:** `.text-metallic` / `.brand-wordmark` (metallic gradient headings + wordmark), `.surface-card` (gradient + hairline card), `.surface-raised`, `.bg-dotgrid`, `.glow-blue`, `.eyebrow` (uppercase `tracking-[0.2em]`, paired with `text-vivid-blue/80`).
- **Buttons:** use the `Button` primitive (variants `primary` / `outline` / `ghost`; sizes `sm` / `md` / `lg`), all pill-shaped (`rounded-full`).
- When building new pages/components, reuse these tokens and primitives so the brand stays consistent.

### Mobile-First (MANDATORY for every page)

**Every page and component must be fully usable and beautiful on a 390px phone. This is not optional and is not a follow-up pass: design and build mobile-first, then enhance for wider screens.** Mobile is the primary viewport (most traffic is phones); a layout that only works on desktop is unfinished.

Rules:
- **Never ship horizontal scrolling of content.** The page body must never scroll sideways at 390px. If something is wider than the viewport, it is a bug, not a scroll affordance.
- **No fixed-min-width layout inside `overflow-x-auto` as the mobile answer.** A wide table/grid in an `overflow-x` box does NOT clip gracefully: on a phone it hides the off-screen columns entirely (this is exactly what broke `/5-levels-ai`). Instead, below the breakpoint, **swap wide multi-column layouts for a stacked / card layout** driven by the same data (render both from one data source; `hidden lg:block` desktop + `lg:hidden` mobile). See `/5-levels-ai` (`src/app/5-levels-ai/page.tsx`) for the reference pattern: a comparison table at `lg`+, a rung-card stack below `lg`.
- **Pick the swap breakpoint from the content width, not by habit.** A `min-w-[52rem]` (832px) table needs ~880px to fit, so swap at `lg` (1024px), not `md` (768px), or scroll returns on tablets.
- **Long unbreakable strings** (commands, URLs, emails) get `[overflow-wrap:anywhere]` or wrap, so they never push past the viewport edge; keep numbers/labels that must stay on one line as `whitespace-nowrap` in a `shrink-0` slot next to a `min-w-0` sibling.
- **Verify before shipping** at 390px: run the Playwright `mobile` project (390px viewport) and eyeball a real mobile screenshot (see the [mobile screenshot verification] memory: headless `--screenshot` lies for mobile; use CDP device-metrics or Playwright's mobile project). Add a mobile assertion/snapshot for any new page with non-trivial layout, following `tests/e2e/mobile-ladder.spec.ts`.
- **Touch + readability:** tap targets ~44px, body text stays legible (don't shrink below the site's `text-sm` for primary copy), respect safe gutters (`px-6`).

### Dev Commands

```bash
npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build
npm run start        # Start production server
npm run test         # Playwright suite (builds + starts, then runs 28 tests)
npm run test:update  # Regenerate visual-regression baselines
```

### Testing

`tests/` holds a Playwright suite (`tests/playwright.config.ts`, specs in `tests/e2e/`) that verifies the redesign from 28 angles: route health (1-6), design-token/brand fidelity (7-11), visual-regression snapshots desktop + mobile (12-15, 28), interactions (16-18), a11y + no-em-dash content rules (19-20), and the `/5-levels-ai` mobile ladder (`mobile-ladder.spec.ts`, 21-27: below `lg` the wide comparison table is swapped for a rail-threaded rung-card stack so no field is clipped on a phone; at `lg`+ the original table is preserved). It runs against a production build on desktop + a Chromium iPhone-sized viewport. Snapshot baselines live under `tests/e2e/visual.spec.ts-snapshots/` and are committed; regenerate with `npm run test:update` after intentional visual changes. Tests have their own `tests/tsconfig.json` (node resolution) and are excluded from the app `tsconfig.json`.

### Site Structure

- `/ai-code-review` is Anastasia Koroleva’s standalone five-page Quala guide to Andrej Karpathy’s AI habits for engineering leads (Newsreader, Inter, JetBrains Mono, three-page preview), added 2026-12-16. Unlisted, noindex, static HTML in `src/app/ai-code-review/route.ts`, local fonts, client JS and PDF in `public/ai-code-review/`. The single email step uses the existing private Quala store via `/api/ai-interview-playbook/lead` with source `ai-code-review-<src>` and immediate download. There is no email delivery. Keep this endpoint if the older interview guide is retired. PDF source in the MS repo under `projects/accounts/anastasia_koroleva/guide_2026-12-16/`.

**Deleted on 2026-10-23, on Oleg's instruction.** Fourteen pages whose source video is private, unlisted or never went out, which he called bad and wanted gone: `/marketing-brain` (the AI chat, with `/api/marketing-brain` and `src/lib/marketing-brain`), `/marketing-brain-knowledge` (it only fed the chat), `/ads-ai`, `/fable-money`, `/opus-5`, `/60k-linkedin-post`, `/high-converting-website`, `/claude-code-second-brain`, `/claude-code-ads`, and the filmed pages `/boris-cherny-ai`, `/elon-musk-ai`, `/sam-altman-ai`, `/claude-code-sessions`, `/andrej-karpathy-ai`. Each slug (and anything under it) 308-redirects to the home page (`DELETED_2026_10_23` in `next.config.ts`; test 79 checks it), and `/claude-website`, which pointed at `/high-converting-website`, now goes home too. Their cards, up-next picks, sitemap and llms.txt entries, tutorial-hub links and tests are gone; the shared limiter moved to `src/lib/rate-limit.ts`. Do not re-port the filmed ones from the vault. Parts of this file below still describe them as they were: treat those passages as history.

**Main page** (`/`) — single page with 6 sections:
1. **Hero** — Tagline, photo, CTAs (`src/components/hero-section.tsx`)
2. **About** — What Oleg does now (`src/components/about-section.tsx`)
3. **Results** — Stats, client proof, credentials (`src/components/results-section.tsx`)
4. **Video** — Looping 5s muted preview, blur + "watch on youtube" on hover (`src/components/video-section.tsx`)
5. **Connect** — Social links + footer (`src/components/connect-section.tsx`)
6. **Header** — Floating nav, blurs on scroll (`src/components/header.tsx`)

**Resource pages** — YouTube video companion pages with setup guides:
- `/Codex-outreach` — Codex for cold outreach
- `/Codex-twitter` — X/Twitter content machine
- `/Codex-tiktok` — Viral TikTok videos
- `/Codex-website` — Build personal website
- `/Codex-social-growth` — Viral social media growth
- `/Codex-trend-scanner` — Trend scanner for 10x more views
- `/Codex-b2b-outreach` — B2B outreach (35% reply rate)
- `/Codex-seo` — SEO optimization
- `/Codex-cowork-outreach` — Codex Cowork for cold outreach
- `/Codex-marketing` — Marketing (SMM, ads, outreach)
- `/Codex-reels` — Viral Instagram Reels
- `/Codex-content` — Content creation in 10 minutes
- `/Codex-interviewer` — AI voice interviewer for content creation

**Tool pages** — free open-source tool lead magnets (GitHub download + setup guide):
- `/linkedin-packaging` (added 2026-11-07) — agent-first LinkedIn packaging guide. Direct same-site download `/downloads/linkedin-packaging.zip` (with attachment headers); no GitHub or terminal steps for visitors. Four steps: unzip/open locally in Codex or Claude Code; connect Kie AI, Apify and Firecrawl keys in a local `.env` file; paste the natural-language brief; compare all 10 generated styles in the local viewer and refine a favorite. No upfront style choice. Step 2 has direct provider key-management links, short creation instructions, a copyable agent prompt that opens `.env` while preserving existing values, and the three exact variable names. Keys are pasted only in the local file, never into the website or chat. Keep both women’s before/after examples and Clare/Lara/Charlie preview controls; only headline/full-size details remain folded. The bottom original-reference gallery shows all 10 saved reference accounts, with attributed source links and a large keyboard-navigable presentation view; these are reconstructed snapshots, not live screenshots. No OS selector, Python onboarding, separate written guide/FAQ or low-value advanced tags. Source project AGENTS.md/CLAUDE.md guide the agent; `serve` runs loopback preview + upload/editable ZIPs. Build website ZIP from the public project’s exact staged source with `scripts/build_public_download.py`; retain its SHA-256/tree manifest, never bundle credentials/caches/private outputs. Tests `tests/e2e/linkedin-packaging.spec.ts`; outside legacy 900-word guide contract.

- `/ads-ai` — AI ads creator (study competitors' Meta ads, generate ad concepts)
- `/high-converting-website` — kit that builds a high-converting landing page with Codex, deployed to a live domain. Carries a distilled conversion playbook (Hormozi + top marketers, the value equation) so the page sells, not just looks nice. Repo: `melnikoff-oleg/high-converting-website`. Proof: Oleg built boldane.com with it and closed a B2B deal. YouTube walkthrough ("How I Built a High-Converting Landing Using Codex") to be added later (see the commented placeholder in `page.tsx`; `ArticleJsonLd` now takes optional `videoId`/`videoTitle`).

**Lead magnet pages** — prompt-based giveaways (no code setup, just copy-paste prompts):
- `/60k-linkedin-post` — 3 AI prompts for LinkedIn content that sells ($60K client case study)

**Marketing Brain pages** — the `marketing-brain/` knowledge base, surfaced on the site:
- `/marketing-brain-knowledge` — static gallery of the whole corpus (8 books + 75 talks, grouped by expert). Data is generated from `marketing-brain/manifest.json` into `src/app/marketing-brain-knowledge/data.ts`. Book covers are served from `public/marketing-brain/book-covers/`.
- `/marketing-brain` — **AI chat** (RAG), branded **"$1B Marketing Brain"**: ask a marketing question, get a streamed, cited answer with visual source cards (book cover + page, or video thumbnail/embed + timecode). This is the visual twin of `marketing-brain/scripts/query.py`. The hero/empty state is deliberately minimal (Jobs-style: title, faces, starter prompts, input, personalize link, nothing else). It shows an **expert portrait strip** (`src/app/marketing-brain/components/expert-strip.tsx`) of the four faces behind the corpus (Hormozi, Brunson, Cialdini, Godin) so visitors instantly grasp whose minds power the answers; portraits are bright color (they appear in a YouTube thumbnail), square face-centered webp crops in `public/marketing-brain/experts/`, unified by a rounded frame + ring + soft drop shadow, with color/lift on hover. Keep visible body text lean (target under ~300 chars).

The two pages are cross-linked (chat header → "browse the sources"; knowledge header + footer → "ask the brain"). The chat (`/marketing-brain`) is also listed in `ResourceFooter`, so it appears in the "more free resources" grid on every resource/tool/lead-magnet page; the knowledge gallery renders the `ResourceFooter` too, linking it to the rest of the site.

Resource pages follow a shared pattern: minimal header, embedded YouTube video, accordion setup steps, cross-linked resource footer. Tool pages follow the same pattern but replace the video embed with a GitHub download CTA and "how it works" overview. Lead magnet pages have their own structure: prompts with copy buttons, how-it-works overview, and client proof. Each lives in `src/app/{slug}/page.tsx` with its own `layout.tsx` for metadata.

**Boldane soft CTAs (2026-07-06):** 7 resource pages carry a `BoldaneCta` card (shared component `src/components/boldane-cta.tsx`, extracted from the `/60k-linkedin-post` inline pattern) placed after the video section, before the `ResourceFooter`. Two angles, chosen by page relevance from Plausible traffic analysis: **DIY-vs-done-for-you** on the content pages (`Codex-interviewer`, `Codex-content`, `Codex-twitter`, `Codex-social-growth`) and **profile-authority** ("prospects check your LinkedIn before replying") on the outreach pages (`Codex-cowork-outreach`, `Codex-b2b-outreach`, `Codex-outreach`). Deliberately NOT on `/Codex-reels`, `/Codex-tiktok`, `/ads-ai`, `/Codex-seo`, `/Codex-trend-scanner`, `/marketing-brain` — wrong audience intent for a done-for-you LinkedIn service; a hard plug there would read as an ad. Copy follows Boldane's rules: no em dashes, never imply ghostwriting ("what you said", not "in your voice" / "in your own words" / "sound like you"), service voice ("a real team", "done for you"). `/60k-linkedin-post` keeps its own inline version. (The homepage previously carried a `ConsultCta` for a paid ~$300 1:1 consult via calendly.com/boldane/ai-consult; removed 2026-07-09, component deleted.)

**Boldane presence policy (de-repetition pass 2026-07-06 — PERMANENT RULE):** **one deliberate Boldane pitch per page, never two.** Organic proof (the Mike Kamo results card) and navigation (connect icon) don't count; pitches do. Repetition reads as insecure, not premium. Concretely: the `ResourceFooter` credit line ("free guides by oleg, founder of Boldane") is behind an opt-in `boldaneCredit` prop, ON only for the 7 pages with no other Boldane mention (Codex-reels, Codex-tiktok, ads-ai, Codex-seo, Codex-trend-scanner, Codex-website, marketing-brain-knowledge) and OFF everywhere else (homepage, the 7 `BoldaneCta` pages, 60k-linkedin-post, high-converting-website). `/marketing-brain` (the chat) renders no ResourceFooter, so it has no Boldane presence at all. The homepage about-section was also de-duplicated against the hero: paragraph order is now media/software thesis first, then "boldane is that idea as a company" (the hero keeps the only "i run boldane"), and the YouTube subscriber count is said once in prose (hero only; 19K+ as of 2026-07-09). When adding a new page: give it either one `BoldaneCta` (content-from-expertise or outreach topics) or `boldaneCredit` (everything else), never both.

**Backend (the site is no longer fully static).** The `/marketing-brain` chat is powered by a serverless Route Handler at `src/app/api/marketing-brain/chat/route.ts`:
- **Retrieval:** TypeScript BM25 (`src/lib/marketing-brain/retriever.ts`) over `src/app/marketing-brain/_data/chunks.json`. Ranking model (keep `query.py` in parity): (1) each chunk's identity (book title+author / video title+expert) is folded into the indexed tokens so a source is matchable by name; (2) the final score is **normalized relevance + a quality prior** (`BM25/maxBM25 + BETA*qualityPrior`, BETA 0.35), NOT a flat multiplier — a multiplier let weakly-matching books hijack video-native topics (e.g. a MrBeast-thumbnails question). Every source has a value score in `src/lib/marketing-brain/quality-scores.json` (books 8-10 by authority; videos 2-7 by view count + depth, each rated individually) generated by `marketing-brain/scripts/build-quality-scores.py`; books get a strong prior (0.90-1.00) so they lead timeless/principle topics, videos a smaller view-graded prior (0.00-0.40). (3) results are capped at `PER_SOURCE` (2) chunks per book/video, and (4) at least `RESERVE_VIDEOS` (2) videos are guaranteed so the best clips are never fully buried. This model was reverse-engineered from 20 diverse scenarios with ideal-mix expectations (`marketing-brain/scripts/sim-ranking-policies.py`): it scored 19/20 vs ~14/20 for the best multiplicative variant. `chunks.json` is a server-only corpus generated by `marketing-brain/scripts/build-web-index.py` (faithful port of `query.py`; rerun after any KB change, after `build-kb.py`). `chunks.json` contains full book text, so it is **server-only** (never under `public/`) and the repo is private; `next.config.ts` adds it to `outputFileTracingIncludes` so it ships with the function on Vercel.
- **Synthesis:** Codex (`@anthropic-ai/sdk`, model `Codex-sonnet-4-6`) streams a cited answer; the route emits sources first, then text deltas, then a final `done` frame carrying the Anthropic `stop_reason` (NDJSON: `sources | delta | error | done`). Requires **`ANTHROPIC_API_KEY`** in `.env` locally and in Vercel env vars.
- **Incomplete-answer UX:** the `done` frame lets the client tell apart a clean finish, a length-cap cutoff, and a dropped/timed-out stream (no `done` frame ever arrives). On length-cap (`done` reason `max_tokens`) the message shows an amber banner with a **continue** button that extends the same answer in place; on a dropped stream it shows a red banner with a **try again** button that re-answers. `max_tokens` is 8000 and `maxDuration` is 60s to make real cutoffs rare. Logic lives in `use-brain-chat.ts` (`send`/`retry`/`continueLast`) and `components/chat-message.tsx`.
- **Abuse protection:** in-memory per-IP daily cap of 30 (`src/lib/rate-limit.ts`, formerly `src/lib/marketing-brain/`); on limit the UI shows a "reach out on LinkedIn (linkedin.com/in/olegdoes)" notice. Approximate (per-instance); upgrade to Vercel KV / Upstash for a hard cap if needed.
- **Copyright:** answers quote sources only briefly (~25 words, attributed); full chunk text never reaches the client.
- **Business-context memory (personalization):** the chat can be taught about the user's business so its advice is personalized. A markdown file `business-context.md` holds it. Storage: locally it sits at the repo root (`marketing-brain-memory/`, gitignored); on Vercel `process.cwd()` (`/var/task`) is read-only, so `src/lib/marketing-brain/memory.ts` bases the dir on `os.tmpdir()` (`/tmp`) when `process.env.VERCEL` is set. Vercel `/tmp` is per-instance and ephemeral (intentional for this MVP; a durable store, Vercel KV / Blob, is the later upgrade). **Because of that, the chat does not rely on the server file in production:** the client sends its loaded "your context" text with each `/api/marketing-brain/chat` request (`businessContext` in the body), and the route prefers it (capped at `MAX_CONTEXT_CHARS`), falling back to the server file only for local dev. This makes personalization work regardless of Vercel's ephemeral fs, and is also correct for multiple visitors (each browser uses its own context). Managed via the "your context" drawer on `/marketing-brain`: paste/edit text, upload files (PDF via `unpdf`, txt/md), or scrape a website (Firecrawl `/v1/scrape` → distilled with `Codex-sonnet-4-6`). Routes: `src/app/api/marketing-brain/memory/{route,scrape,upload,extract}`. Auto-capture: after each turn, `memory/extract` (Sonnet 4.6) appends durable business facts the user mentions, with an undo toast + a persisted toggle. Requires `FIRECRAWL_API_KEY` (already in `.env`). Helpers: `src/lib/marketing-brain/{memory,firecrawl,distill}.ts`. Integration tests: with the server running, `node scripts/test-marketing-brain-memory.mjs` (snapshots + restores the real memory; exercises scrape/upload/chat/extract; 18 assertions).

**Shared components:**
- UI primitives in `src/components/ui/` (`Button`, `Card`) — see Design System above
- Animation primitives in `src/components/motion/` (TextEffect, AnimatedGroup)
- `src/components/accordion.tsx` — Reusable accordion for setup steps (used by resource pages)
- `src/components/resource-footer.tsx` — Cross-linked footer showing all other resource pages with icons (uses `lucide-react`). Rendered on every resource/tool/lead-magnet page and the Marketing Brain knowledge gallery. NOT on the homepage (removed 2026-07-09: "more free resources" read wrong there and Oleg wants the page to end on the connect section's "cheers, oleg"; the homepage has no footer/copyright line at all). The Marketing Brain chat is the first entry. When adding a new resource page, update `RESOURCES` in `src/components/resources-data.ts` (the current shared source used by the footer and recommendations), `src/lib/seo/sitemap-routes.ts`, and the summary in `src/app/llms.txt/route.ts`. Takes an opt-in `boldaneCredit` prop for the "founder of Boldane" credit line — see the Boldane presence policy above for which pages get it.
- `src/components/boldane-cta.tsx` — `BoldaneCta` (soft-CTA card, copy passed as children) + `BoldaneLink` (styled boldane.com link). Used on 7 resource pages (see "Boldane soft CTAs" above); when adding a new resource page, decide whether a Boldane plug is relevant (content-from-expertise or outreach topics: yes; virality/ads/SEO topics: no).

---

## Notes

- Keep context minimal but sufficient — avoid bloat
- Plans live in `plans/` with dated filenames for history
- Outputs are organized by type/purpose in `outputs/`
- Reference materials go in `reference/` for reuse

## Quala guide delivery (2026-12-17)

The standalone noindex page at /ai-native-engineer uses the eight-page Quala PDF, its sample images and local fonts from public/ai-native-engineer. POST /api/ai-native-engineer saves an opt-in to the existing private Quala bucket with source ai-native-<src>. A dedicated production-only QUALA_RESEND_KEY sends a single email from Boldane with the PDF attached and a fallback link. Accepted means Resend accepted the message. No newsletter. Keep /ai-code-review, /ai-interview-playbook and their resources unchanged. See plans/2026-12-17-quala-ai-native.md.

The unlisted Russian handoff page /quala-setup includes an English Claude Code prompt, portable Quala source ZIP, preview email and PDF. After changing the landing, guide assets, mail copy or kit, run `python3 scripts/quala-kit/build.py` at the repo root. Commit the regenerated public/quala-setup files and src/app/quala-setup/kit.ts together. The prompt pins the ZIP checksum. Never include real credentials or records in the archive. Keep the demo on its existing verified sender and the portable route on Quala’s own configurable sender and storage.

## Christmas film case study (2026-12-18)

`/christmas` is an English YouTube resource. The 30-day board is a dated sales snapshot with sync pending, never a claim of take-home pay. Keep the 56 prompts in `src/app/christmas/prompts.json` and the plain text download in `public/christmas/` in sync. The bakery couple has aliases. Keep client images, job URLs and originals out of the public files. The calculator uses made-up costs.
