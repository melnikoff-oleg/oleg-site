(() => {
  const $ = selector => document.querySelector(selector);
  const sample = $('.book img');
  const folder = sample.getAttribute('src').replace(/sample-1\.webp$/, '');
  const modal = $('dialog');
  const descriptions = [
    sample.alt,
    "Compare the five levels from gated access to AI-native engineering.",
    "Parallel work. One agent fixes a link while a second tests login."
  ];
  let current = 0;
  function render(step) {
    current = (current + step + descriptions.length) % descriptions.length;
    sample.src = folder + 'sample-' + (current + 1) + '.webp';
    sample.alt = descriptions[current];
    $('dialog img').src = sample.src;
    $('dialog img').alt = sample.alt;
    document.querySelectorAll('.controls span').forEach(s => s.textContent = 'Preview ' + (current + 1) + ' of 3');
  }
  document.querySelectorAll('[data-step]').forEach(b => b.onclick = () => render(Number(b.dataset.step)));
  $('.book').onclick = $('.zoom').onclick = () => { render(0); modal.showModal(); };
  $('#close').onclick = () => modal.close();
  modal.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') render(-1);
    if (e.key === 'ArrowRight') render(1);
  });
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  const form = $('#request');
  const email = $('#email');
  const send = $('.primary');
  const error = $('#error');
  const success = $('#success');
  email.oninput = () => { error.textContent = ''; email.removeAttribute('aria-invalid'); };
  form.onsubmit = async event => {
    event.preventDefault();
    if (send.disabled) return;
    const address = email.value.trim();
    send.disabled = email.readOnly = true;
    $('.primary span').textContent = 'Sending…';
    error.textContent = '';
    const src = new URLSearchParams(location.search).get('src') || 'direct';
    try {
      const r = await fetch(form.action, {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({email:address, website:form.elements.website.value, src:src.slice(0,24)}),
        signal: AbortSignal.timeout(27000)
      });
      if (r.status === 400) {
        error.textContent = 'Check your email address and try again.';
        email.setAttribute('aria-invalid','true');
      } else if (r.status === 429) {
        error.textContent = 'Too many requests. Please try again later.';
      } else if (r.ok && (await r.json()).ok === true) {
        form.hidden = true;
        $('#success strong').textContent = address;
        success.hidden = false;
        $('#success h2').focus();
      } else throw new Error();
    } catch {
      error.textContent = 'We couldn’t confirm your email was sent. Please try again in a moment.';
    } finally {
      send.disabled = email.readOnly = false;
      $('.primary span').textContent = 'Email me the PDF';
    }
  };
  $('#success button').onclick = () => {
    success.hidden = true; form.hidden = false; email.value = ''; email.focus();
  };
})();
