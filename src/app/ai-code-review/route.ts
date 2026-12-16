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
<title>How Andrej Karpathy uses AI | Anastasia Koroleva, Quala</title>
<meta name="description" content="Learn from Andrej Karpathy’s approach to AI. Three habits, illustrated examples and questions for your engineering team.">
<meta name="robots" content="noindex,follow">
<meta name="theme-color" content="#e7ece2">
<link rel="icon" href="/ai-code-review/leaf.svg">
<link rel="canonical" href="https://www.oleg.ae/ai-code-review">
<meta property="og:url" content="https://www.oleg.ae/ai-code-review">
<meta property="og:type" content="website">
<meta property="og:title" content="How Andrej Karpathy uses AI | Quala">
<meta property="og:description" content="Three habits to look for on your engineering team. An independent five-page guide by Anastasia Koroleva.">
<meta property="og:image" content="https://www.oleg.ae/ai-code-review/karpathy-guide.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="How Andrej Karpathy uses AI by Anastasia Koroleva, founder of Quala">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" type="font/woff2" crossorigin href="/ai-code-review/inter.woff2">
<link rel="stylesheet" href="/ai-code-review/guide.css?v=karpathy">
<script src="/ai-code-review/guide.js?v=karpathy" defer></script>
</head>
<body>
<header>
  <a class="logo" href="https://quala.dev/" aria-label="Quala home"><img width="25" height="25" src="/ai-code-review/leaf.svg" alt="">quala</a>
  <a class="demo" href="https://cal.com/quala/demo?utm_source=linkedin&amp;utm_medium=guide&amp;utm_campaign=karpathy_guide">Book a demo <span aria-hidden="true">↗</span></a>
</header>
<main>
  <section>
    <p class="tag">Free guide &nbsp; / &nbsp; 5 pages</p>
    <h1>What your team can learn from <em>Andrej Karpathy</em></h1>
    <p class="intro">How do you spot good judgment when AI writes the code?</p>
    <p class="copy">Three habits from Karpathy’s projects and posts, with a question you can ask your engineers about each one.</p>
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
      <a id="download" class="primary" href="/ai-code-review/Quala-AI-Code-Review.pdf?v=karpathy" download="Quala-Karpathy.pdf">Download PDF <span aria-hidden="true">↓</span></a>
      <a class="open" href="/ai-code-review/Quala-AI-Code-Review.pdf?v=karpathy" target="_blank" rel="noopener">Open in browser ↗</a>
    </div>
    <noscript><a href="/ai-code-review/Quala-AI-Code-Review.pdf?v=karpathy">Read the PDF</a></noscript>
  </section>
  <figure>
    <button class="preview" type="button" aria-haspopup="dialog" aria-label="Enlarge preview">
      <img id="sheet" src="/ai-code-review/karpathy-1.webp" width="500" height="700" alt="How Andrej Karpathy uses AI. Three habits to look for on your team.">
    </button>
    <figcaption class="controls" hidden>
      <button type="button" id="previous" aria-label="Previous sample page">←</button>
      <span id="position" aria-live="polite">Preview &nbsp; 1 / 3</span>
      <button type="button" id="next" aria-label="Next sample page">→</button>
    </figcaption>
  </figure>
</main>
<dialog aria-label="Enlarged page">
  <button type="button" aria-label="Close preview">×</button>
  <img alt="">
</dialog>
</body>
</html>`;
