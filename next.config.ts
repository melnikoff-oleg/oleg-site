import type { NextConfig } from "next";
import { shortLinks } from "./short-links";

const DELETED_2026_10_23 = [
  "marketing-brain",
  "marketing-brain-knowledge",
  "ads-ai",
  "fable-money",
  "opus-5",
  "60k-linkedin-post",
  "high-converting-website",
  "claude-code-second-brain",
  "claude-code-ads",
  "boris-cherny-ai",
  "elon-musk-ai",
  "sam-altman-ai",
  "claude-code-sessions",
  "andrej-karpathy-ai",
];

const nextConfig: NextConfig = {
  experimental: {
    // Put the CSS in the HTML instead of two render-blocking requests, so the
    // first paint needs one round trip, not two. Measured 2026-10-16, Lighthouse
    // mobile with real (devtools) throttling: FCP and LCP 1.6 s without, 0.8-0.9 s
    // with. The cost is bytes: the HTML grows ~36 KB gzipped (the stylesheet is
    // also repeated in the RSC payload) and nothing is cached across pages, a
    // fair trade for a site whose visitors mostly arrive cold from a video.
    inlineCss: true,
  },
  images: {
    // Prefer modern formats for the optimized <Image> outputs.
    formats: ["image/avif", "image/webp"],
    // No 2048/3840 variants. Nothing on the site is drawn wider than ~960 CSS px,
    // so 1920 covers it at 2x; without this cap a 3x tablet asked for the 3840
    // hero (measured 2026-10-16), the biggest file on the page for no visible gain.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
    ],
  },
  async redirects() {
    return [
      // oleg.ae/preview: the Instagram page system (static copy from the MS repo, insta_system/tools/export_static.py).
      { source: "/preview", destination: "/preview/index.html", permanent: false },
      // Tracked short links for YouTube descriptions (oleg.ae/yt-ig and so on), see short-links.ts.
      ...shortLinks.map(({ path, to }) => ({ source: path, destination: to, permanent: false })),
      // oleg.ae/27: the short link for the "27 Genius Ways to Use Claude" video description. It lives
      // here and not in short-links.ts because that list bans digits in a slug, and this one is the
      // number in the title. Same four tags, same 307.
      {
        source: "/27",
        destination:
          "/claude-use-cases?utm_source=youtube&utm_medium=social&utm_campaign=free-guide&utm_content=description-27-ways-to-use-claude",
        permanent: false,
      },
      // Five resources moved to boldane.com on 2026-11-11. Temporary (307), so they can come back.
      ...["linkedin-packaging", "linkedin-swipe-file", "cybersecurity-linkedin-formats", "founder-linkedin-formats", "design-linkedin-formats"].map(
        (slug) => ({ source: `/${slug}`, destination: `https://boldane.com/${slug}`, permanent: false }),
      ),
      {
        // The library page lived here for a day, was linked from the search
        // page, and is in the sitemap Google already fetched. Permanent, so the
        // ranking follows it to the flat slug rather than being split.
        source: "/viral-reels/browse",
        destination: "/reels",
        permanent: true,
      },
      {
        // The search page was folded into the library on 2026-08-25: it was a
        // search box over an empty screen, and the library it searched is now
        // under the same box. Permanent, so whatever ranking /viral-reels had
        // follows it rather than being split between a live page and a dead one.
        source: "/viral-reels",
        destination: "/reels",
        permanent: true,
      },
      {
        // The library's own slug until 2026-08-27, when it took /reels: the
        // page a visitor calls "reels" should live at /reels. Everything Google
        // has indexed under the old one points here.
        source: "/viral-reels-browse",
        destination: "/reels",
        permanent: true,
      },
      {
        // Same move, the other end of the corpus.
        source: "/viral-reels-creators",
        destination: "/creators",
        permanent: true,
      },
      {
        // ~245 creator pages hung under the old slug and every one of them is
        // in a sitemap Google has already fetched.
        source: "/viral-reels-creators/:account",
        destination: "/creators/:account",
        permanent: true,
      },
      {
        // The ideas chat, deleted on 2026-08-27. It read the same corpus, so
        // the library is where someone arriving on its slug wants to be.
        source: "/viral-reels-ideas",
        destination: "/reels",
        permanent: true,
      },
      // ---- The 2026-08-27 SEO consolidation (seo/2026-08-27-strategy.md) ----
      // Five pages whose source video is private or removed, each targeting a
      // keyword with under 20 searches a month, each competing with a stronger
      // sibling. Permanent, so whatever equity they hold lands on the page that
      // can use it. They stay reachable because old video descriptions and
      // recommendations.json still point at them.
      {
        // Same topic as /claude-b2b-outreach, which has the live video and the
        // reply-rate proof. Two pages were splitting one weak signal.
        source: "/claude-outreach",
        destination: "/claude-b2b-outreach",
        permanent: true,
      },
      {
        // Trend scanning is step one of the growth system, not a separate one.
        source: "/claude-trend-scanner",
        destination: "/claude-social-growth",
        permanent: true,
      },
      {
        // Interviewing is an input to the content system.
        source: "/claude-interviewer",
        destination: "/claude-content",
        permanent: true,
      },
      {
        // Pointed at /high-converting-website until that page was deleted on
        // 2026-10-23 (see below), so it now lands on the home page too.
        source: "/claude-website",
        destination: "/",
        permanent: true,
      },
      {
        // 10 searches a month, video gone, no repo. The hub is where someone
        // arriving on it is actually trying to get to.
        source: "/claude-seo",
        destination: "/claude-code-tutorial",
        permanent: true,
      },
      // ---- Deleted on 2026-10-23, on Oleg's instruction ----
      // Fourteen pages whose source video is private, unlisted or never went
      // out (and /marketing-brain-knowledge, which only fed /marketing-brain).
      // Oleg called them bad and wanted them gone. Their slugs land on the home
      // page so old links, search results and private-video descriptions do
      // not dead-end. Do not re-port them from the vault.
      ...DELETED_2026_10_23.map((slug) => ({
        source: `/${slug}/:path*`,
        destination: "/",
        permanent: true,
      })),
      // ---- Deleted on 2026-10-24, on Oleg's instruction ----
      // The /ideas vote board (and /ideas/admin with it): 11 visitors in three
      // months, nothing linking to it once its suggest form went. Home, like
      // the pages above.
      {
        source: "/ideas/:path*",
        destination: "/",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/downloads/linkedin-packaging.zip",
        headers: [
          { key: "Content-Type", value: "application/zip" },
          { key: "Content-Disposition", value: 'attachment; filename="linkedin-packaging.zip"' },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
      {
        // Long-lived caching for the static media served straight from public/
        // (the looping preview + poster; the hero is a hashed static import now,
        // served immutable from /_next/static) so repeat visits paint
        // from cache instead of re-fetching the heavy assets.
        source: "/:file(preview.mp4|preview-poster.jpg)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
