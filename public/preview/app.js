// InstaSystem: one page, three tabs (Content, Research, Playbook). A viewer only: feedback goes to Claude Code.
// Everything comes from accounts/<account>/data/site.json. Links: #content/<batch id>, #research/<hunt id>, #playbook.
const ACCOUNT = new URLSearchParams(location.search).get('account') || 'boundedo';
const TABS = [['content', 'Content'], ['research', 'Research'], ['playbook', 'Playbook']];
let S = null, LIST = [], AT = -1;      // LIST: the tiles on screen, AT: the one open in the card
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const full = (n) => (n ?? 0).toLocaleString('en-US');
const short = (n) => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace('.0', '') + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'K' : n >= 1e3 ? (n / 1e3).toFixed(1).replace('.0', '') + 'K' : String(n ?? 0);
const usd = (x) => '$' + (x >= 100 ? Math.round(x).toLocaleString('en-US') : x.toFixed(2));
const day = (d, y) => d ? new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(y ? { year: 'numeric' } : {}) }) : '';
const cap1 = (s) => s ? s[0].toUpperCase() + s.slice(1) : '';
const ago = (d) => { const n = Math.max(0, Math.round((Date.now() - new Date(d + 'T12:00:00')) / 864e5)), f = (k, w) => `${k} ${w}${k === 1 ? '' : 's'} ago`; return n < 1 ? 'today' : n < 7 ? f(n, 'day') : n < 30 ? f(Math.round(n / 7), 'week') : n < 365 ? f(Math.round(n / 30), 'month') : f(Math.round(n / 365), 'year'); };
const x = (n) => (n >= 10 ? Math.round(n) : n) + 'x';
const PLAY = '<svg viewBox="0 0 24 24"><path d="M6 3.5v17a1 1 0 001.5.86l14-8.5a1 1 0 000-1.72l-14-8.5A1 1 0 006 3.5z"/></svg>';
const views = (n) => `<span class="vw">${PLAY}${short(n)}</span>`;
const pic = (cover, video) => cover ? `<img src="${esc(cover)}" alt="" loading="lazy">` : video ? `<video src="${esc(video)}#t=0.5" preload="metadata" muted playsinline></video>` : '';
const tag = (t, c) => t ? `<span class="tag ${c || ''}">${t}</span>` : '';
const stTag = (s) => { s = (s || '').toLowerCase(); return s.includes('posted') ? tag('Posted', 'green') : s.includes('ready') ? tag('Ready for review', 'orange') : s ? tag(esc(cap1(s)), 'blue') : ''; };
const plays = (v) => v.live.reduce((s, l) => s + (l.plays || 0), 0);

async function load() {
  const r = await fetch('/preview/site.json?t=' + Date.now());
  if (!r.ok) throw new Error('no data');
  S = await r.json();
  document.title = `InstaSystem · ${S.account.name}`;
  $('#acc').innerHTML = `${S.account.avatar ? `<img src="${esc(S.account.avatar)}" alt="">` : ''}@${esc(S.account.instagram)}`;
  $('#tabs').innerHTML = TABS.map(([k, t]) => `<a href="#${k}" data-k="${k}">${t}</a>`).join('');
  route();
}

function route() {
  if (!S) return;
  const [k0, id] = location.hash.slice(1).split('/'), k = TABS.some(([t]) => t === k0) ? k0 : 'content';
  document.querySelectorAll('#tabs a').forEach((a) => a.classList.toggle('on', a.dataset.k === k));
  LIST = [];
  $('#main').innerHTML = VIEW[k](id);
}
addEventListener('hashchange', () => { closeCard(); route(); scrollTo(0, 0); });

// the left list + the open item on the right
const split = (tab, label, items, cur, body) => `<div class="split"><aside><h4>${label}</h4>${items.map((i) => `<a href="#${tab}/${esc(i.id)}" class="${i.id === cur.id ? 'on' : ''}">${i.cover ? `<img src="${esc(i.cover)}" alt="" loading="lazy">` : '<img alt="">'}<div><b>${esc(i.title)}</b><span>${day(i.date)} · ${i.count}</span>${i.tag || ''}</div></a>`).join('')}</aside><section>${body}</section></div>`;
const head = (date, title, tags) => `<p class="over">${date}</p><h1>${esc(title)}</h1><p class="tags">${tags.filter(Boolean).join('')}</p>`;
const name = (t) => t.replace(/^Batch \d+:\s*/i, '').replace(/^./, (c) => c.toUpperCase());        // the list shows the number apart

const VIEW = {};

VIEW.content = (id) => {
  if (!S.batches.length) return '<p class="empty">No batch yet.</p>';
  const b = S.batches.find((q) => q.id === id) || S.batches[0], ins = b.insights || {}, n = b.videos.length;
  LIST = b.videos.map((v) => ({ kind: 'v', v, b }));
  const why = [['What worked for us', ins.own], ['What works for competitors', ins.competitors], ['New things we test', ins.new]].filter(([, a]) => a && a.length);
  const body = head(day(b.date, 1), b.title, [stTag(b.status), tag(`${n} video${n === 1 ? '' : 's'}`), b.cost.usd != null && tag(`${usd(b.cost.usd)}${b.cost.per_video != null ? ` · ${usd(b.cost.per_video)} each` : ''}`), b.plays ? tag(`${short(b.plays)} views`) : ''])
    + `<div class="grid">${b.videos.map((v, i) => `<button class="tile" data-i="${i}" title="#${esc(v.n)} ${esc(v.title || v.hook)}">${pic(v.cover || v.cover_fallback, v.video)}${v.live.length ? views(plays(v)) : ''}</button>`).join('')}</div>`
    + (b.summary || why.length ? `<details><summary>Why this batch</summary>${b.summary ? `<p>${esc(b.summary)}</p>` : ''}${why.map(([t, a]) => `<h3>${t}</h3><ul>${a.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>`).join('')}</details>` : '')
    + (b.cost.lines.length ? `<details><summary>Cost</summary><table>${b.cost.lines.map((l) => `<tr><td>${esc(l.what)}</td><td>${esc(l.tool || '')}</td><td class="r">${l.usd != null ? usd(l.usd) : 'not tracked'}</td></tr>`).join('')}</table>${b.cost.note ? `<p class="mute">${esc(b.cost.note)}</p>` : ''}</details>` : '');
  return split('content', 'Batches', S.batches.map((q) => { const c = q.videos.find((v) => v.cover || v.cover_fallback); return { id: q.id, title: name(q.title), date: q.date, count: `${q.videos.length} videos`, cover: c && (c.cover || c.cover_fallback), tag: stTag(q.status) }; }), b, body);
};

VIEW.research = (id) => {
  if (!S.hunts.length) return '<p class="empty">No research yet.</p>';
  const h = S.hunts.find((q) => q.id === id) || S.hunts[0];
  LIST = h.outliers.map((r) => ({ kind: 'r', r, h }));
  const body = head(day(h.date, 1), h.title, [tag(`${h.outliers.length} outliers`, 'green'), h.reels_read && tag(`${full(h.reels_read)} reels read`), h.usd != null && tag(usd(h.usd))])
    + `<div class="grid wide">${h.outliers.map((r, i) => `<div><button class="tile" data-i="${i}">${pic(r.cover, r.video)}${views(r.plays)}${r.used.length ? '<span class="used">Used</span>' : ''}</button><p class="under">${tag(x(r.score), 'green')}@${esc(r.account)}</p><p class="under">${ago(r.date)}</p></div>`).join('')}</div>`;
  return split('research', 'Hunts', S.hunts.map((q) => ({ id: q.id, title: q.title, date: q.date, count: `${q.outliers.length} reels`, cover: (q.outliers[0] || {}).cover })), h, body);
};

VIEW.playbook = () => {
  const p = S.playbook, col = (t, sub, a) => `<section><h2>${t}<span>${a.length}</span></h2><p class="mute">${sub}</p><ol>${a.map((q) => `<li><span>${esc(q.text)}</span>${q.image ? `<button class="thumb" data-img="${esc(q.image)}"><img src="${esc(q.image)}" alt=""></button>` : ''}</li>`).join('')}</ol></section>`;
  return `<div class="book"><h1>Playbook</h1><div class="cols">${col('Rules', 'Every new video follows these.', p.rules)}${col('Ideas', 'Not tried yet.', p.ideas)}</div></div>`;
};

// ---------- the card: one video, big, with arrows to the next one
const row = (label, c, html) => html ? `<div class="sec">${tag(label, c)}${html}</div>` : '';
const stats = (a) => `<div class="stats">${a.filter(Boolean).map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>`;
const findReel = (url) => { const m = /\/reel\/([^/?]+)/.exec(url || ''); if (!m) return null; for (const h of S.hunts) { const r = h.outliers.find((q) => q.code === m[1]); if (r) return { h, r }; } return null; };
function openCard(i) {
  const it = LIST[i]; if (!it) return; AT = i;
  let media, info;
  if (it.kind === 'v') {
    const { v, b } = it, cover = v.cover || v.cover_fallback, l = v.live[0], src = v.source || {}, ref = findReel(src.url);
    media = v.video ? `<video src="${esc(v.video)}" ${cover ? `poster="${esc(cover)}"` : ''} controls autoplay playsinline></video>` : `${cover ? `<img src="${esc(cover)}" alt="">` : ''}<p class="nofile">No video file here.${l ? ` <a href="${esc(l.url)}" target="_blank" rel="noopener">Watch on Instagram</a>` : ''}</p>`;
    const q = /"([^"]+)"/.exec(src.label || ''), srcTitle = ref ? `@${esc(ref.r.account)}${q ? ` · “${esc(q[1])}”` : ''}` : esc(src.label || '');
    info = `<p class="over">Video #${esc(v.n)}</p><h2>${esc(v.title || v.hook)}</h2>
      <p class="tags">${[l ? tag('Posted', 'green') : tag('Not posted', 'orange'), v.usd != null && tag(usd(v.usd)), v.seconds && tag(`${esc(v.seconds)} s`), l && `<a class="tag" href="${esc(l.url)}" target="_blank" rel="noopener">Instagram ↗</a>`].filter(Boolean).join('')}</p>
      ${l ? stats([[short(plays(v)), 'views'], [full(l.likes), 'likes'], [full(l.shares), 'shares'], [`${l.x}x`, 'our normal']]) : ''}
      ${row('Caption', 'blue', v.caption && `<p class="pre box">${esc(v.caption)}</p>`)}
      ${row('Why we made it', 'orange', v.why && `<p class="pre">${esc(v.why)}</p>`)}
      ${row('Idea from', 'green', src.label && `<a class="ref" ${ref ? `href="#research/${esc(ref.h.id)}"` : src.url ? `href="${esc(src.url)}" target="_blank" rel="noopener"` : ''}>${(ref && ref.r.cover) || src.cover ? `<img src="${esc((ref && ref.r.cover) || src.cover)}" alt="">` : ''}<span>${srcTitle}${ref ? `<small>${PLAY}${short(ref.r.plays)} views<i>·</i><b>${x(ref.r.score)}</b> their normal<i>·</i>${ago(ref.r.date)}</small>` : ''}</span></a>`)}`;
  } else {
    const { r } = it;
    media = r.video ? `<video src="${esc(r.video)}" ${r.cover ? `poster="${esc(r.cover)}"` : ''} controls autoplay playsinline></video>` : `${r.cover ? `<img src="${esc(r.cover)}" alt="">` : ''}<p class="nofile"><a href="${esc(r.url)}" target="_blank" rel="noopener">Watch on Instagram</a></p>`;
    info = `<p class="over">${day(r.date, 1)} · ${ago(r.date)}</p><h2>@${esc(r.account)}</h2>
      <p class="tags">${[r.used.length && tag('Used', 'orange'), r.seconds && tag(`${r.seconds} s`), `<a class="tag" href="${esc(r.url)}" target="_blank" rel="noopener">Instagram ↗</a>`].filter(Boolean).join('')}</p>
      ${stats([[x(r.score), r.source === 'keyword search' ? 'the search normal' : 'their normal'], [short(r.plays), 'views'], [short(r.likes), 'likes'], r.shares != null && [short(r.shares), 'shares']])}
      ${row('Caption', 'blue', r.caption && `<p class="pre box">${esc(r.caption)}</p>`)}
      ${row('Used in', 'orange', r.used.length && r.used.map((u) => `<a class="ref" href="#content/${esc(u.batch)}"><span>#${esc(u.n)} ${esc(u.title)}</span></a>`).join(''))}`;
  }
  $('#card').innerHTML = `<button class="nav prev" data-step="-1" ${i ? '' : 'disabled'} aria-label="Previous">‹</button><div class="sheet"><div class="media">${media}</div><div class="info">${info}</div><button class="x" data-close aria-label="Close">×</button></div><button class="nav next" data-step="1" ${i < LIST.length - 1 ? '' : 'disabled'} aria-label="Next">›</button>`;
  $('#card').hidden = false; document.body.style.overflow = 'hidden';
}
function closeCard() { const m = $('#card'); if (m.hidden) return; m.innerHTML = ''; m.hidden = true; document.body.style.overflow = ''; AT = -1; }
const step = (d) => { if (AT >= 0 && LIST[AT + d]) openCard(AT + d); };

document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('[data-close]') || t === $('#card')) return closeCard();
  const g = t.closest('[data-img]'); if (g) { $('#card').innerHTML = `<img class="zoom" src="${esc(g.dataset.img)}" alt="" data-close>`; $('#card').hidden = false; return; }
  const s = t.closest('[data-step]'); if (s) return step(+s.dataset.step);
  const o = t.closest('[data-i]'); if (o) return openCard(+o.dataset.i);
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCard(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

load().catch((e) => { $('#main').innerHTML = `<p class="empty">No data for the account “${esc(ACCOUNT)}”. Run: python3 tools/build_data.py ${esc(ACCOUNT)}</p>`; console.error(e); });
