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
<title>How to tell if your team uses AI well | Anastasia Koroleva, Quala</title>
<meta name="description" content="A five-page guide for engineering leaders. Spot three good AI habits in team updates and learn what to ask when someone says AI did the work.">
<meta name="robots" content="noindex,follow">
<meta name="theme-color" content="#e7ece2">
<link rel="icon" href="/ai-code-review/leaf.svg">
<link rel="canonical" href="https://www.oleg.ae/ai-code-review">
<meta property="og:url" content="https://www.oleg.ae/ai-code-review">
<meta property="og:type" content="website">
<meta property="og:title" content="How to tell if your team uses AI well | Quala">
<meta property="og:description" content="Three habits, everyday examples and questions to ask your engineers. A five-page guide by Anastasia Koroleva.">
<meta property="og:image" content="https://www.oleg.ae/ai-code-review/team-guide.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="How to tell if your team uses AI well by Anastasia Koroleva, founder of Quala">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" type="font/woff2" crossorigin href="/ai-code-review/inter.woff2">
<link rel="stylesheet" href="/ai-code-review/guide.css?v=team-guide">
<script src="/ai-code-review/guide.js?v=team-guide" defer></script>
</head>
<body>
<header>
  <a class="logo" href="https://quala.dev/" aria-label="Quala home"><img width="25" height="25" src="/ai-code-review/leaf.svg" alt="">quala</a>
  <a class="demo" href="https://cal.com/quala/demo?utm_source=linkedin&amp;utm_medium=guide&amp;utm_campaign=ai_code_review">Book a demo <span aria-hidden="true">↗</span></a>
</header>
<main>
  <section>
    <p class="tag">Free guide &nbsp; / &nbsp; 5 pages</p>
    <h1>How well does your team use AI?</h1>
    <p class="intro">“I used AI” tells you very little.</p>
    <p class="copy">Spot three habits that show good judgment. Get examples from everyday work and questions you can use at your next team meeting.</p>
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
      <a id="download" class="primary" href="/ai-code-review/Quala-AI-Code-Review.pdf?v=team-guide" download>Download PDF <span aria-hidden="true">↓</span></a>
      <a class="open" href="/ai-code-review/Quala-AI-Code-Review.pdf?v=team-guide" target="_blank" rel="noopener">Open in browser ↗</a>
    </div>
    <noscript><a href="/ai-code-review/Quala-AI-Code-Review.pdf?v=team-guide">Read the PDF</a></noscript>
  </section>
  <figure>
    <div class="sample">
      <p class="tag">From the guide</p>
      <div id="habit" aria-live="polite" aria-atomic="true">
      <img src="/ai-code-review/plane.png" width="150" height="150" alt="">
      <h2>They check what could go wrong.</h2>
      <blockquote>“I tapped Send twice to make sure only one email went out.”</blockquote>
      </div>
      <div class="controls" hidden>
        <button type="button" id="previous" aria-label="Previous habit" aria-controls="habit">←</button>
        <span id="position">1 / 3</span>
        <button type="button" id="next" aria-label="Next habit" aria-controls="habit">→</button>
      </div>
    </div>
  </figure>
</main>
</body>
</html>`;
