// Short links on oleg.ae, the same shape as boldane.com/yt-ig (see short-links.ts in boldane-site):
// a clean address for a YouTube description, forwarding to the page with its four tracking tags.
// One line per link. Temporary redirects (307), so a destination can be changed at any time without
// browsers holding on to the old one. Rules and the full list: dantane vault, areas/attribution/README.md
//
// A video uses the same slug on both sites: oleg.ae/yt-ig is its free guide, boldane.com/yt-ig its
// agency link, and both carry the same utm_content, so one video reads as one row.
const guide = (page: string, video: string, spot = "description") =>
  `${page}?utm_source=youtube&utm_medium=social&utm_campaign=free-guide&utm_content=${spot}-${video}`;

// A LinkedIn post that sends people to a page here (sent to everyone who comments the word).
const post = (page: string, item: string) =>
  `${page}?utm_source=linkedin&utm_medium=social&utm_campaign=free-guide&utm_content=post-${item}`;

// Five resources moved to boldane.com on 2026-11-11 (Oleg: these lead magnets fit Boldane better).
// Their short links stay here and forward to the new home with the same tags.
const BOLDANE = "https://boldane.com";

export const shortLinks: { path: string; to: string }[] = [
  { path: "/yt-ig", to: guide("/claude-reels", "viral-instagram-reels") },
  { path: "/yt-co", to: guide("/claude-cowork-outreach", "cold-outreach-b2b-sales") },
  { path: "/yt-mk", to: guide("/claude-marketing", "claude-code-marketing") },
  { path: "/yt-cc", to: guide("/claude-content", "content-creation-10-minutes") },
  { path: "/yt-bo", to: guide("/claude-b2b-outreach", "b2b-outreach-35-reply-rate") },
  { path: "/yt-tt", to: guide("/claude-tiktok", "viral-tiktok-videos") },
  { path: "/yt-br", to: guide("/claude-code-instagram", "banger-instagram-reels") },
  { path: "/yt-tw", to: guide("/claude-twitter", "x-twitter-content-machine") },
  { path: "/yt-mh", to: guide("/claude-riemann-hypothesis", "claude-math-history") },
  { path: "/yt-ip", to: guide("/instagram-viral-pages", "viral-instagram-pages-higgsfield") },
  { path: "/yt-sg", to: guide("/claude-social-growth", "viral-social-media-growth") },
  { path: "/yt-fl", to: guide("/5-levels-ai", "five-levels-ai") },
  { path: "/yt-ce", to: guide("/", "claude-ceo-slow-down") },
  { path: "/yt-lo", to: guide("/", "linkedin-outreach-agent") },
  { path: "/yt-lp", to: guide(BOLDANE + "/linkedin-packaging", "linkedin-profile-packaging") },
  { path: "/yt-lc", to: guide(BOLDANE + "/linkedin-packaging", "linkedin-profile-packaging", "pinned-comment") },
  { path: "/yt-gp", to: guide("/claude-use-cases", "27-ways-to-use-claude", "pinned-comment") },
  { path: "/yt-rs", to: guide("/claude-3d-shorts", "roblox-3d-shorts-one-prompt") },
  { path: "/yt-rc", to: guide("/claude-3d-shorts", "roblox-3d-shorts-one-prompt", "pinned-comment") },
  // Second line of the same description: the 15 styles page.
  { path: "/yt-st", to: guide("/3d-shorts-styles", "roblox-3d-shorts-one-prompt", "description-styles") },
  // The MAGI-2 video with Higgsfield (2026-12-03): the prompts page, from the description and the pinned comment.
  { path: "/yt-mg", to: guide("/magi-2-prompts", "magi-2-ai-video-ad-higgsfield") },
  { path: "/yt-mj", to: guide("/magi-2-prompts", "magi-2-ai-video-ad-higgsfield", "pinned-comment") },
  // LinkedIn post "30 best LinkedIn profiles" (comment SWIPE), 2026-11-11.
  { path: "/li-sw", to: post(BOLDANE + "/linkedin-swipe-file", "linkedin-profile-swipe-file") },
  // LinkedIn posts "30 viral LinkedIn formats" for three niches (comment CYBER, FOUNDER, DESIGN), 2026-11-11.
  { path: "/li-cy", to: post(BOLDANE + "/cybersecurity-linkedin-formats", "cybersecurity-linkedin-formats") },
  { path: "/li-fo", to: post(BOLDANE + "/founder-linkedin-formats", "founder-linkedin-formats") },
  { path: "/li-de", to: post(BOLDANE + "/design-linkedin-formats", "design-linkedin-formats") },
  // The Insta System video with Higgsfield (2026-12-09): the setup page, from the description and the pinned comment.
  { path: "/yt-is", to: guide("/insta-system", "insta-system-higgsfield") },
  { path: "/yt-ix", to: guide("/insta-system", "insta-system-higgsfield", "pinned-comment") },
  // The Home Designer video with Higgsfield (2026-12-14): the app and its prompt, from the description and the pinned comment.
  { path: "/yt-hd", to: guide("/home-designer", "home-designer-nano-banana-3") },
  { path: "/yt-hc", to: guide("/home-designer", "home-designer-nano-banana-3", "pinned-comment") },
  // The AI Christmas movies video (2026-12-19): the playbook PDF sent for an email, from the description and the pinned comment.
  { path: "/yt-xm", to: guide("/christmas-playbook", "ai-christmas-movies") },
  { path: "/yt-xp", to: guide("/christmas-playbook", "ai-christmas-movies", "pinned-comment") },
  // Ready for the pinned comment on the Instagram pages video, which still has the plain page link.
  { path: "/yt-ic", to: guide("/instagram-viral-pages", "viral-instagram-pages-higgsfield", "pinned-comment") },
];
