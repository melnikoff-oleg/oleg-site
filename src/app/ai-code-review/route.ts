// Standalone client page, independent of Oleg's homepage and the older interview guide.
export const dynamic = "force-static";

export function GET() {
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex, follow",
    },
  });
}

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>The 10-minute AI code review | Anastasia Koroleva, Quala</title>
<meta name="description" content="A free four-page guide for engineering leaders. Use three questions and a worked example to review an AI-assisted pull request with your team.">
<meta name="robots" content="noindex,follow">
<meta name="theme-color" content="#e7ece2">
<link rel="icon" href="/ai-code-review/leaf.svg">
<link rel="canonical" href="https://www.oleg.ae/ai-code-review">
<meta property="og:url" content="https://www.oleg.ae/ai-code-review">
<meta property="og:type" content="website">
<meta property="og:title" content="The 10-minute AI code review | Quala">
<meta property="og:description" content="Both tests passed. The customer still paid $5 too much. Three questions for your next engineering 1:1.">
<meta property="og:image" content="https://www.oleg.ae/ai-code-review/share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The 10-minute AI code review by Anastasia Koroleva, founder of Quala">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" type="font/woff2" crossorigin href="/ai-code-review/inter.woff2">
<link rel="stylesheet" href="/ai-code-review/guide.css">
<script src="/ai-code-review/guide.js" defer></script>
</head>
<body>
<header>
  <a class="logo" href="https://quala.dev/" aria-label="Quala home"><img width="25" height="25" src="/ai-code-review/leaf.svg" alt="">quala</a>
  <a class="demo" href="https://cal.com/quala/demo?utm_source=linkedin&amp;utm_medium=guide&amp;utm_campaign=ai_code_review">Book a demo <span aria-hidden="true">↗</span></a>
</header>
<main>
  <section>
    <p class="tag">Free guide &nbsp; / &nbsp; 4 pages</p>
    <h1>Would your team catch this AI coding mistake?</h1>
    <p class="intro">Both tests passed. The customer still paid $5 too much.</p>
    <p class="copy">Use this example and three questions in your next 1:1 to see how an engineer guides an AI agent, checks its code and fixes a bug.</p>
    <div class="author">
      <img src="/ai-code-review/author.webp" alt="" width="46" height="46">
      <p>Anastasia Koroleva<span>Founder of Quala</span></p>
    </div>
    <form id="lead" method="post" action="/api/ai-interview-playbook/lead">
      <div class="fields">
        <input id="email" aria-label="Work email" placeholder="Work email" autocomplete="email" type="email" required maxlength="200" aria-describedby="notice error">
        <button class="primary" type="submit">Get the free PDF <span aria-hidden="true">↓</span></button>
      </div>
      <p id="error" role="alert"></p>
      <p id="notice">Download immediately. Anastasia may follow up by email.</p>
    </form>
    <div id="success" hidden>
      <p tabindex="-1">Your guide is ready.</p>
      <a id="download" class="primary" href="/ai-code-review/Quala-AI-Code-Review.pdf" download>Download PDF <span aria-hidden="true">↓</span></a>
      <a class="open" href="/ai-code-review/Quala-AI-Code-Review.pdf" target="_blank" rel="noopener">Open in browser ↗</a>
    </div>
    <noscript><a href="/ai-code-review/Quala-AI-Code-Review.pdf">Read the PDF</a></noscript>
  </section>
  <figure>
    <button class="preview" type="button" aria-haspopup="dialog" aria-label="Enlarge the first page">
      <span class="pages"><img src="/ai-code-review/cover.webp" width="1200" height="1550" alt="The 10-minute AI code review. Free shipping starts at $50, but the receipt shows a $5 shipping fee on a $50 order."></span>
      <span class="hint"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6m-3-3v6"/></svg>Preview page 1</span>
    </button>
  </figure>
</main>
<dialog aria-label="First page of The 10-minute AI code review">
  <button type="button" aria-label="Close preview">×</button>
  <img src="/ai-code-review/cover.webp" alt="The 10-minute AI code review. Bring one AI-assisted pull request to your next 1:1. Free shipping starts at $50. The agent’s code passed both tests. Why did this customer still pay $5 for shipping?">
</dialog>
</body>
</html>`;
