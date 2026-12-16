(() => {
  const form = document.getElementById('lead');
  const email = document.getElementById('email');
  const button = form.querySelector('button');
  const error = document.getElementById('error');
  const success = document.getElementById('success');
  const params = new URLSearchParams(location.search);
  const source = (params.get('src') || params.get('utm_source') || 'direct').replace(/[^a-z0-9_-]/gi, '').slice(0, 24);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    error.textContent = '';
    const address = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(address)) {
      error.textContent = 'Please enter a complete email address.';
      email.focus();
      return;
    }
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: address, step: 'email', src: 'ai-code-review-' + source }),
        signal: controller.signal,
      });
      if (!response.ok || !(await response.json()).ok) {
        error.textContent = response.status === 429
          ? 'Too many requests. Please try again later.'
          : 'Couldn’t save your request. Please try again.';
        return;
      }
      form.hidden = true;
      success.hidden = false;
      success.querySelector('p').focus({ preventScroll: true });
      document.getElementById('download').click();
    } catch {
      error.textContent = 'Couldn’t connect. Check your connection and try again.';
    } finally {
      clearTimeout(timer);
      button.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
})();

// Readers can browse the short examples. The PDF includes the stories and follow-up questions.
(() => {
  const habit = document.getElementById('habit');
  const picture = habit.querySelector('img');
  const heading = habit.querySelector('h2');
  const quote = habit.querySelector('blockquote');
  const items = [
    [picture.src, heading.textContent, quote.textContent],
    ['/ai-code-review/judgment.png', 'They know when to ignore AI.',
     '“AI suggested a new dashboard. We already have a report that does the job.”'],
    ['/ai-code-review/limits.png', 'They give AI clear limits.',
     '“I asked AI to make photos load faster without losing image quality.”'],
  ];
  let index = 0;
  function show(offset) {
    index = (index + offset + items.length) % items.length;
    const [src, title, line] = items[index];
    picture.src = src;
    heading.textContent = title;
    quote.textContent = line;
    document.getElementById('position').textContent = (index + 1) + ' / ' + items.length;
  }
  document.getElementById('previous').addEventListener('click', () => show(-1));
  document.getElementById('next').addEventListener('click', () => show(1));
  document.querySelector('.controls').hidden = false;
})();
