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

// Preview the cover and first two lessons, keeping the complete download on the form.
(() => {
  const sheet = document.getElementById('sheet');
  const pages = [
    sheet.alt,
    'Start with the result you actually want. Karpathy asked Claude for a video site based on recommendations from Hacker News. Ask which problem your engineer wanted to solve.',
    'Too much to read? Ask for a picture. A cancellation flow shows who keeps access and for how long. Ask what the customer sees.',
  ];
  const dialog = document.querySelector('dialog');
  const enlarged = dialog.querySelector('img');
  let index = 0;
  function show(offset) {
    index = (index + offset + pages.length) % pages.length;
    sheet.src = '/ai-code-review/karpathy-' + (index + 1) + '.webp';
    sheet.alt = pages[index];
    document.getElementById('position').textContent = 'Preview  ' + (index + 1) + ' / ' + pages.length;
  }
  document.getElementById('previous').addEventListener('click', () => show(-1));
  document.getElementById('next').addEventListener('click', () => show(1));
  document.querySelector('.controls').hidden = false;
  document.querySelector('.preview').addEventListener('click', () => {
    enlarged.src = sheet.src;
    enlarged.alt = sheet.alt;
    dialog.showModal();
  });
  dialog.addEventListener('click', e => {
    if (e.target === dialog || e.target.closest('button')) dialog.close();
  });
})();
