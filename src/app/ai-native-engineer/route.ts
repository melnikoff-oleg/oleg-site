export const dynamic = "force-static";

export function GET() {
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
  });
}

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>The five levels of an AI-native engineer | Quala</title>
<meta name="description" content="Find your team’s level and see what to delegate next. A free illustrated guide by Anastasia Koroleva, based on Boris Cherny’s five levels of AI adoption.">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#f8f8f1">
<link rel="canonical" href="https://www.oleg.ae/ai-native-engineer">
<meta property="og:url" content="https://www.oleg.ae/ai-native-engineer">
<meta property="og:type" content="website">
<meta property="og:title" content="The five levels of an AI-native engineer">
<meta property="og:description" content="What can one engineer ship with AI? Find your level in this illustrated 8-page guide from Anastasia Koroleva, founder of Quala.">
<meta property="og:image" content="https://www.oleg.ae/ai-native-engineer/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/ai-native-engineer/leaf.svg">
<link rel="preload" as="font" type="font/woff2" crossorigin href="/ai-native-engineer/newsreader.woff2">
<link rel="preload" as="font" type="font/woff2" crossorigin href="/ai-native-engineer/newsreader-italic.woff2">
<link rel="stylesheet" href="/ai-native-engineer/guide.css">
<script defer src="/ai-native-engineer/guide.js"></script>
</head>
<body>
<header>
  <a class="logo" href="https://quala.dev/" aria-label="Quala home"><img src="/ai-native-engineer/leaf.svg" alt="" width="34" height="34">quala</a>
  <div class="byline"><img src="/ai-native-engineer/author.webp" alt="" width="42" height="42">
  <div>Anastasia Koroleva<span>Founder of Quala</span></div></div>
</header>
<main>
<section class="pitch">
  <div class="tag"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14"/></svg>Free PDF guide <i></i> 8 pages</div>
  <h1>The five levels of an<br><em>AI-native engineer</em></h1>
  <p class="lead">How much can one engineer ship with AI?</p>
  <p class="intro">Boris Cherny, creator of Claude Code, mapped out five levels of AI adoption. See how the work changes as you go from fixing a link to migrating a codebase.</p>
  <ul>
    <li>Find your team’s level in one chart.</li>
    <li>Get two steps to move up a level.</li>
  </ul>
  <form id="request" method="post" action="/api/ai-native-engineer">
    <label for="email">Email address</label>
    <input type="text" name="website" tabindex="-1" autocomplete="off" hidden aria-hidden="true">
    <div class="fields">
      <input type="email" id="email" name="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="254" required placeholder="you@company.com" aria-describedby="notice error">
      <button class="primary" type="submit"><span>Email me the PDF</span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></button>
    </div>
    <p id="error" role="alert"></p>
    <p id="notice">One email from Boldane with your free PDF. No newsletter.</p>
  </form>
  <section id="success" hidden aria-live="polite">
    <h2 tabindex="-1">Check your inbox</h2>
    <p>We sent the PDF to <strong></strong>. Look for an email from Boldane. If you don’t see it, check your spam folder.</p>
    <button type="button">Use another email</button>
  </section>
</section>
<figure>
  <button type="button" class="book" aria-label="Enlarge guide preview" aria-haspopup="dialog">
    <img src="/ai-native-engineer/sample-1.webp" width="1080" height="1350" alt="Guide cover featuring Boris Cherny, creator of Claude Code." fetchpriority="high">
  </button>
  <div class="controls">
    <button type="button" data-step="-1" aria-label="Previous sample page">←</button>
    <button type="button" class="zoom" aria-haspopup="dialog" aria-label="Open preview"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 7v6m-3-3h6"/></svg><span aria-live="polite">Preview 1 of 3</span></button>
    <button type="button" data-step="1" aria-label="Next sample page">→</button>
  </div>
</figure>
</main>
<footer><span>© Quala</span><a href="https://boldane.com/privacy">Privacy</a></footer>
<dialog aria-label="Sample pages">
  <button type="button" id="close" aria-label="Close preview">×</button>
  <img width="1080" height="1350" alt="">
  <div class="controls">
    <button type="button" data-step="-1" aria-label="Previous sample page">←</button>
    <span aria-live="polite"></span>
    <button type="button" data-step="1" aria-label="Next sample page">→</button>
  </div>
</dialog>
</body>
</html>`;
