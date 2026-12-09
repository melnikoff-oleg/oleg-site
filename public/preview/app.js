// Instagram page system: one page, six tabs. Everything comes from accounts/<account>/data/site.json.
const Q = new URLSearchParams(location.search);
const ACCOUNT = Q.get('account') || 'boundedo';
const TABS = [['account', 'Account'], ['batches', 'Batches'], ['learned', 'What we learned'], ['competitors', 'Competitors'], ['money', 'Money'], ['how', 'How it works']];
const SHARE = {
  '70': { tag: '70% · Proven', name: 'Proven', text: 'close to what already works' },
  '20': { tag: '20% · Next door', name: 'Next door', text: 'one step away from what works' },
  '10': { tag: '10% · Wild', name: 'Wild', text: 'a brand-new idea' },
  'test': { tag: 'Test', name: 'Test', text: 'trying different ideas' },
};
let S = null, withNext = false;
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const full = (n) => (n ?? 0).toLocaleString('en-US');
const short = (n) => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'K' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : String(n ?? 0);
const usd = (x) => x == null ? '<span class="na">not tracked</span>' : '$' + (x >= 100 ? Math.round(x).toLocaleString('en-US') : x.toFixed(2));
const day = (d) => d ? new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '';
const cap1 = (s) => s ? s[0].toUpperCase() + s.slice(1) : '';
const xText = (x) => x == null ? '' : x >= 1.15 ? `${x >= 10 ? Math.round(x) : x}x our normal` : x <= 0.85 ? `${x}x our normal` : 'about our normal';
const tag = (s) => `<span class="tag s${esc(s)}">${(SHARE[s] || SHARE.test).tag}</span>`;
const PLAY = '<svg width="11" height="12" viewBox="0 0 11 12"><path d="M1 1l9 5-9 5z" fill="currentColor"/></svg>';
const IC = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  plan: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  video: '<rect x="3" y="5" width="13" height="14" rx="3"/><path d="M16 10l5-3v10l-5-3z"/>',
  loop: '<path d="M4 12a8 8 0 0114-5l2 2M20 12a8 8 0 01-14 5l-2-2"/><path d="M20 4v5h-5M4 20v-5h5"/>',
};
const icon = (k) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const frame = (video) => `<video src="${esc(video)}#t=0.5" preload="metadata" muted playsinline style="width:100%;height:100%;object-fit:cover"></video>`;   // no cover file: show a frame of the video
const placeholder = (label, text) => `<div class="ph"><b>${esc(label)}</b>${esc(text || '')}</div>`;

async function load() {
  const r = await fetch('/preview/site.json?t=' + Date.now());
  if (!r.ok) throw new Error('no data');
  S = await r.json();
  const a = S.account, c = (a.brand && a.brand.colors) || {}, v = Object.values(c);
  const css = document.documentElement.style;
  css.setProperty('--accent', c.blue || c.accent || c.primary || v[0] || '#0091ff');
  css.setProperty('--hot', c.red || c.hot || c.secondary || v[1] || '#ff4245');
  css.setProperty('--ink', c.navy || c.dark || c.ink || v[2] || '#040a18');
  const font = a.brand && a.brand.font;
  if (font) {
    css.setProperty('--font', `"${font}"`);
    try { const f = new FontFace(font, `url(${font.replace(/\s+/g, '')}.ttf)`, { weight: '400 800' }); document.fonts.add(f); f.load().catch(() => {}); } catch (e) {}
  }
  document.title = `${a.name} · Instagram page system`;
  $('#brand-name').textContent = a.name;
  $('#brand-sub').textContent = `@${a.instagram} · Instagram page system`;
  if (a.avatar) $('#brand-av').src = a.avatar; else $('#brand-av').remove();
  $('#tabs').innerHTML = TABS.map(([k, t]) => `<a href="#${k}" data-k="${k}">${t}</a>`).join('');
  route();
}

function route() {
  if (!S) return;
  const k = TABS.some(([t]) => t === location.hash.slice(1)) ? location.hash.slice(1) : 'account';
  document.querySelectorAll('#tabs a').forEach((a) => a.classList.toggle('on', a.dataset.k === k));
  $('#main').innerHTML = VIEW[k]();
  const on = $('#tabs a.on'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}
addEventListener('hashchange', () => { closeModal(); route(); scrollTo(0, 0); });

// ---------- lookups
const postBy = (code) => S.posts.find((p) => p.code === code);
const videoBy = (bid, folder) => { const b = S.batches.find((b) => b.id === bid); return b && b.videos.find((v) => v.folder === folder); };
const nextBatch = () => S.batches.find((b) => (b.status || '').toLowerCase() !== 'posted' && b.videos.some((v) => !v.live.length));
const vidCover = (v) => v.cover || v.cover_fallback || null;
function vidState(v, b) {
  if (v.live.length) return 'live';
  const st = (v.status || '').toLowerCase();
  if (st === 'being made' || st === 'planned') return st;
  return (b.status || '').toLowerCase() === 'posted' ? 'off' : 'ready';
}

// ---------- screens
const VIEW = {};

VIEW.account = () => {
  const p = S.profile || {}, st = S.stats, nb = nextBatch();
  const fresh = withNext && nb ? nb.videos.filter((v) => !v.live.length) : [];
  const tiles = fresh.map((v) => `<button class="tile" data-open="v|${esc(nb.id)}|${esc(v.folder)}">${vidCover(v) ? `<img src="${esc(vidCover(v))}" alt="" loading="lazy">` : v.video ? frame(v.video) : placeholder(cap1(v.status === 'planned' ? 'planned' : 'being made'), v.title || v.hook)}<span class="new">NEW</span></button>`)
    .concat(S.posts.map((x) => `<button class="tile" data-open="p|${x.code}">${x.cover ? `<img src="${esc(x.cover)}" alt="" loading="lazy">` : placeholder('Reel', x.hook)}<span class="plays">${PLAY}${short(x.plays)}</span></button>`)).join('');
  const asc = [...S.posts].sort((a, b) => a.date.localeCompare(b.date)), max = Math.max(1, ...asc.map((x) => x.plays));
  const bars = asc.map((x) => `<button class="${st.best && x.code === st.best.code ? 'best' : ''}" style="height:${Math.max(2, x.plays / max * 100)}%" title="${esc(day(x.date) + ' · ' + full(x.plays) + ' plays · ' + x.hook)}" data-open="p|${x.code}"></button>`).join('');
  return `<div class="page-head"><h1>${esc(S.account.name)} on Instagram</h1><p>${esc(S.account.business || '')} Every reel on this page is made with AI.</p></div>
  <section class="acct">
    <div class="phonecol">
      <div class="switch"><button class="${withNext ? '' : 'on'}" data-next="0">Live now</button><button class="${withNext ? 'on' : ''}" data-next="1" ${nb ? '' : 'disabled'}>Live + next batch</button></div>
      <div class="phone">
        <div class="ig-top">${esc(p.username || S.account.instagram)}</div>
        <div class="ig-head">${S.account.avatar ? `<img src="${esc(S.account.avatar)}" alt="">` : ''}
          <div class="ig-stats"><div><b>${full(st.reels + fresh.length)}</b>reels</div><div><b>${full(p.followersCount)}</b>followers</div><div><b>${full(p.followsCount)}</b>following</div></div></div>
        <div class="ig-name">${esc(p.fullName || S.account.name)}</div>
        <div class="ig-bio">${esc(p.biography || '')}</div>
        ${S.account.site ? `<a class="ig-link" href="https://${esc(S.account.site)}" target="_blank" rel="noopener">${esc(S.account.site)}</a>` : '<div style="height:12px"></div>'}
        <div class="ig-tabs"><span>${PLAY} Reels</span></div>
        <div class="grid3">${tiles}</div>
      </div>
      <p class="small mute" style="margin-top:10px;text-align:center">${withNext && nb ? `${fresh.length} new videos from “${esc(nb.title)}” are on top.` : nb ? `Tap “Live + next batch” to see the page with the ${nb.videos.filter((v) => !v.live.length).length} new videos.` : 'No new batch is waiting right now.'}</p>
    </div>
    <div class="side">
      <div class="nums five">
        <div class="num big"><span>Total plays</span><b>${short(st.total_plays)}</b><em>${full(st.total_plays)} plays on ${st.reels} reels</em></div>
        <div class="num"><span>Best reel</span><b>${st.best ? short(st.best.plays) : '0'}</b><em>${st.best ? esc(cap1(st.best.hook)) : ''}</em></div>
        <div class="num"><span>A normal reel gets</span><b>${short(st.median_plays)}</b><em>plays (the middle reel of the page)</em></div>
        <div class="num"><span>Reels live</span><b>${st.reels}</b><em>all made with AI</em></div>
        <div class="num"><span>Followers</span><b>${full(p.followersCount)}</b><em>@${esc(S.account.instagram)}</em></div>
      </div>
      <div class="card chart"><h3>Plays per reel</h3><p class="small mute">One bar is one reel. Oldest on the left. Tap a bar to watch the reel.</p>
        <div class="bars">${bars}</div><div class="axis"><span>${asc.length ? day(asc[0].date) : ''}</span><span>${asc.length ? day(asc[asc.length - 1].date) : ''}</span></div></div>
      ${S.account.goal ? `<div class="card" style="margin-top:14px"><span class="lbl">The goal</span><p>${esc(S.account.goal)}</p></div>` : ''}
    </div>
  </section>`;
};

function videoCard(v, b) {
  const state = vidState(v, b), cv = vidCover(v), src = v.source || {};
  const live = state === 'live'
    ? v.live.map((l) => `<div><b>${full(l.plays)} plays</b> · ${xText(l.x)} <span class="mute">· live ${day(l.date)}</span></div>`).join('')
    : `<span class="mute">${{ off: v.note && /posted/i.test(v.note) ? esc(v.note) : 'Not on the page now', ready: 'Ready. Not posted yet', 'being made': 'Being made', planned: 'Planned' }[state]}</span>`;
  const srcIn = `${src.cover ? `<img src="${esc(src.cover)}" alt="">` : ''}<span><b style="font-weight:600">${{ own: 'From our page', competitor: 'From a competitor', new: 'New idea' }[src.type] || 'Idea'}</b>${src.label ? ': ' + esc(src.label) : ''}</span>`;
  return `<article class="vid">
    <button class="cover" data-open="v|${esc(b.id)}|${esc(v.folder)}">${cv ? `<img src="${esc(cv)}" alt="" loading="lazy">` : v.video ? frame(v.video) : placeholder(state === 'planned' ? 'Planned' : state === 'being made' || state === 'ready' ? 'Being made' : 'No picture on this computer', v.title)}
      ${v.n != null ? `<span class="n">#${esc(v.n)}</span>` : ''}${v.video ? `<span class="go">${PLAY}</span>` : ''}</button>
    <div class="body">
      <div class="row">${tag(v.share)}${v.seconds ? `<span class="chip">${esc(v.seconds)} sec</span>` : ''}<span class="chip">${usd(v.usd)}</span></div>
      <h3>${esc(v.title || v.hook)}</h3>
      ${v.hook && v.title ? `<div class="why"><b>First line</b>“${esc(v.hook)}”</div>` : ''}
      ${v.why ? `<div class="why"><b>Why we made it</b>${esc(v.why)}</div>` : ''}
      ${src.url ? `<a class="src" href="${esc(src.url)}" target="_blank" rel="noopener">${srcIn}</a>` : `<div class="src">${srcIn}</div>`}
      ${v.caption ? `<div class="cap">${esc(v.caption)}</div>` : ''}
      <div class="live">${live}</div>
    </div></article>`;
}

function splitBar(b) {
  const n = b.videos.length || 1, keys = ['70', '20', '10', 'test'].filter((k) => b.split[k]);
  return `<div class="split"><span class="lbl">How the batch is split</span><div class="split-bar">${keys.map((k) => `<div class="s${k}" style="flex:${b.split[k]}">${b.split[k]}</div>`).join('')}</div>
    <div class="legend">${keys.map((k) => `<span><i class="s${k}"></i>${SHARE[k].name}: ${b.split[k]} of ${n} (${Math.round(b.split[k] / n * 100)}%), ${SHARE[k].text}</span>`).join('')}</div></div>`;
}

const OPEN = new Set();
VIEW.batches = () => {
  if (!S.batches.length) return `<div class="page-head"><h1>Batches</h1><p>No batch yet.</p></div>`;
  return `<div class="page-head"><h1>Batches</h1><p>We make videos in batches, about once a week. Each batch shows what we made, why we made it and what it cost.</p></div>` + S.batches.map((b, i) => {
    const ins = b.insights || {}, c = b.cost, st = (b.status || '').toLowerCase();
    const all = i === 0 || OPEN.has(b.id) || b.videos.length <= 4, vids = all ? b.videos : b.videos.slice(0, 4);
    const col = (t, a) => `<div><h3>${t}</h3>${a && a.length ? `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p class="small mute" style="margin-top:8px">Nothing noted for this batch.</p>'}</div>`;
    return `<section class="card batch" id="b-${esc(b.id)}">
      <div class="batch-top"><div class="chips"><span class="chip">${day(b.date)}</span><span class="chip ${st === 'posted' ? 'ok' : 'wait'}">${esc(cap1(b.status || ''))}</span>${b.phase ? `<span class="chip accent">${b.phase === '70/20/10' ? '70 / 20 / 10 plan' : esc(cap1(b.phase))}</span>` : ''}</div>
        <h2>${esc(b.title)}</h2>${b.summary ? `<p>${esc(b.summary)}</p>` : ''}</div>
      <div class="facts">
        <div class="fact"><span>Videos</span><b>${b.videos.length}</b><em>${b.posted_count} live on the page now</em></div>
        <div class="fact"><span>Batch cost</span><b class="${c.usd == null ? 'na' : ''}">${c.usd == null ? 'not tracked' : usd(c.usd)}</b><em>${c.usd != null && c.partial ? 'some parts not tracked' : c.credits != null ? full(c.credits) + ' credits' : '&nbsp;'}</em></div>
        <div class="fact"><span>Cost per video</span><b class="${c.per_video == null ? 'na' : ''}">${c.per_video == null ? 'not tracked' : usd(c.per_video)}</b><em>${c.per_video != null ? 'batch cost / videos' : '&nbsp;'}</em></div>
        <div class="fact"><span>Plays so far</span><b>${b.plays ? short(b.plays) : '0'}</b><em>from its live reels</em></div>
      </div>
      ${splitBar(b)}
      <div class="ins">${col('What worked for us', ins.own)}${col('What works for competitors', ins.competitors)}${col('New things we test', ins.new)}</div>
      <div class="vids">${vids.map((v) => videoCard(v, b)).join('')}</div>
      ${all ? '' : `<button class="more" data-more="${esc(b.id)}">Show all ${b.videos.length} videos</button>`}
    </section>`;
  }).join('');
};

const rankRow = (p, i) => `<li data-open="p|${p.code}">${p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy">` : '<img alt="">'}<div class="t">${i != null ? i + '. ' : ''}${esc(cap1(p.hook))}<span>${day(p.date)}${p.format ? ' · ' + esc(p.format) : ''}</span></div>
  <div class="p">${full(p.plays)}<span class="${p.x >= 1.15 ? 'up' : p.x <= 0.85 ? 'down' : ''}">${xText(p.x)}</span></div></li>`;
let allRank = false;
VIEW.learned = () => {
  const st = S.stats, L = S.learn, n = st.reels, lim = L.test_until || 30, ranked = [...S.posts].sort((a, b) => b.plays - a.plays);
  const groups = (title, note, rows, label) => {
    if (!rows || !rows.length) return '';
    const max = Math.max(1, ...rows.map((r) => r.median));
    return `<div class="card"><h2>${title}</h2><p class="small mute" style="margin:4px 0 10px">${note}</p>${rows.map((r) => `<div class="hbar"><div>${label(r.name)}<small>${r.count} reel${r.count === 1 ? '' : 's'}</small></div><div class="track"><div style="width:${r.median / max * 100}%"></div></div><div class="v">${short(r.median)}<small>best ${short(r.best)}</small></div></div>`).join('')}</div>`;
  };
  return `<div class="page-head"><h1>What we learned</h1><p>We look at our own numbers before every batch. More of what works, less of what does not.</p></div>
  <div class="stack">
    <div class="card"><h2>The method: play it like a slot machine</h2>
      <p style="margin-top:8px;max-width:860px">The first ${lim} videos are a <b>wide test</b>. We try many different ideas: our best guess about the audience, plus ideas that went viral for competitors. After ${lim} posted videos we switch to <b>70 / 20 / 10</b>: 70% of new videos stay close to what already works, 20% are one step away, 10% are wild new ideas. It is like a row of slot machines: play more on the one that pays, and keep trying the others, because the next winner may be there.</p>
      <div class="path"><div style="width:${Math.min(100, n / lim * 100)}%"></div></div>
      <p class="small"><b>${n} of ${lim} videos are live.</b> <span class="mute">${n < lim ? `This page is still in the wide test. ${lim - n} more to go.` : 'This page now runs on 70 / 20 / 10.'}</span></p></div>
    <div class="two">
      <div class="card"><h2>Top 5 reels</h2><p class="small mute">A normal reel on this page gets ${full(st.median_plays)} plays.</p><ul class="rank">${ranked.slice(0, 5).map((p, i) => rankRow(p, i + 1)).join('')}</ul></div>
      <div class="card"><h2>Bottom 5 reels</h2><p class="small mute">The weakest ones. We make less of these.</p><ul class="rank">${ranked.slice(-5).reverse().map((p, i) => rankRow(p, ranked.length - i)).join('')}</ul></div>
    </div>
    <div class="two">
      ${groups('3D cartoon or realistic?', 'Plays of a normal reel of each look.', L.by_format, (k) => esc(k === '3D' ? '3D cartoon' : cap1(k)))}
      ${groups('Proven, next door or wild?', 'Plays of a normal reel of each group.', L.by_share, (k) => (SHARE[k] || SHARE.test).name + (k === 'test' ? '' : ` (${k}%)`))}
    </div>
    <div class="card"><h2>All ${n} reels, best first</h2><ul class="rank">${(allRank ? ranked : ranked.slice(0, 8)).map((p, i) => rankRow(p, i + 1)).join('')}</ul>
      ${allRank || ranked.length <= 8 ? '' : `<button class="more" data-allrank style="margin:12px 0 0;width:100%">Show all ${n} reels</button>`}</div>
  </div>`;
};

VIEW.competitors = () => {
  const m = S.outliers_meta || {};
  if (!S.outliers.length) return `<div class="page-head"><h1>Competitors</h1><p>No competitor research yet. It shows up here after the next scrape.</p></div>`;
  return `<div class="page-head"><h1>Competitors</h1><p>Reels from other pages that got far more plays than is normal for them. We study these and make our own version.${m.scraped ? ` Last check: ${day(m.scraped)}, ${full(m.reels_read)} reels read, cost ${usd(m.usd)}.` : ''}</p></div>
  <div class="comps">${S.outliers.map((r) => `<a class="comp" href="${esc(r.url)}" target="_blank" rel="noopener">
    <div class="cv">${r.cover ? `<img src="${esc(r.cover)}" alt="" loading="lazy">` : placeholder('Reel', '')}<span class="score">${r.score >= 10 ? Math.round(r.score) : r.score}x ${r.source === 'keyword search' ? 'the normal' : 'their normal'}</span></div>
    <div class="b"><b>@${esc(r.account)}</b><div>${short(r.plays)} plays · ${day(r.date)}</div><p>${esc((r.caption || '').slice(0, 140))}</p></div></a>`).join('')}</div>
  <p class="small mute" style="margin-top:16px">“Their normal” = the middle reel of that account. “The normal” = the middle reel of the same Instagram search, for pages we do not follow yet.</p>`;
};

VIEW.money = () => {
  const M = S.money, hf = (S.pricing || {}).higgsfield || {}, bs = [...S.batches].reverse(), max = Math.max(1, ...bs.map((b) => b.cost.usd || 0));
  const priced = S.batches.filter((b) => b.cost.per_video != null), order = ['Video clips', 'Voice', 'Music', 'Research', 'Other'];
  const cats = order.filter((k) => M.categories[k]).map((k) => [k, M.categories[k]]), cmax = Math.max(1, ...cats.map(([, c]) => c.usd));
  const loose = M.research.filter((r) => !r.in_batch);
  return `<div class="page-head"><h1>Money</h1><p>Every dollar this page has cost, in plain numbers. If a cost was not written down, we say “not tracked”. We never show it as zero.</p></div>
  <div class="stack">
    <div class="nums">
      <div class="num big"><span>Total spent (tracked)</span><b>${usd(M.total_usd)}</b><em>${M.videos_priced} AI videos with tracked cost, plus research</em></div>
      <div class="num"><span>One AI video costs about</span><b>${usd(M.avg_video_usd)}</b><em>${M.videos_priced ? `average of the ${M.videos_priced} videos with tracked cost` : ''}</em></div>
      <div class="num"><span>One batch costs about</span><b>${priced.length ? usd(priced.reduce((s, b) => s + b.cost.usd, 0) / priced.length) : usd(null)}</b><em>${priced.length ? `average of ${priced.length} tracked batch${priced.length === 1 ? '' : 'es'}` : ''}</em></div>
      <div class="num"><span>Research so far</span><b>${M.categories.Research && M.categories.Research.tracked ? usd(M.categories.Research.usd) : usd(null)}</b><em>reading Instagram: our numbers and the competitors</em></div>
    </div>
    <div class="card"><h2>Cost per batch</h2><div class="tbl"><table><tr><th>Batch</th><th>Videos</th><th class="mb" style="width:28%"></th><th class="r">Batch cost</th><th class="r">Per video</th></tr>
      ${bs.map((b) => `<tr><td><a href="#batches" data-goto="${esc(b.id)}">${esc(b.title)}</a><div class="small mute">${day(b.date)}</div></td><td>${b.videos.length}</td><td class="mb"><div class="mbar"><div style="width:${(b.cost.usd || 0) / max * 100}%"></div></div></td>
        <td class="r"><b style="font-weight:600">${usd(b.cost.usd)}</b>${b.cost.usd != null && b.cost.partial ? '<div class="small mute">+ parts not tracked</div>' : ''}</td><td class="r">${usd(b.cost.per_video)}</td></tr>`).join('')}
      ${loose.map((r) => `<tr><td>${esc(r.what)}<div class="small mute">${day(r.date)} · not in a batch yet</div></td><td></td><td class="mb"><div class="mbar"><div style="width:${r.usd / max * 100}%"></div></div></td><td class="r"><b style="font-weight:600">${usd(r.usd)}</b></td><td class="r"></td></tr>`).join('')}
      <tr><td><b style="font-weight:600">Total</b></td><td>${M.videos_total}</td><td class="mb"></td><td class="r"><b style="font-weight:600">${usd(M.total_usd)}</b></td><td class="r"></td></tr></table></div>
      ${M.batches_untracked ? `<p class="small mute" style="margin-top:12px">The 3D cartoon batches were made with code, not with Higgsfield, and their voice and music cost was not written down. So they show “not tracked”.</p>` : ''}</div>
    <div class="two">
      <div class="card"><h2>Where the money went</h2><div style="margin-top:8px">${cats.map(([k, c]) => `<div class="hbar"><div>${k}</div><div class="track"><div style="width:${c.usd / cmax * 100}%"></div></div><div class="v">${c.tracked ? usd(c.usd) : usd(null)}<small>${c.untracked ? (c.tracked ? 'some not tracked' : '&nbsp;') : '&nbsp;'}</small></div></div>`).join('')}</div>
        <p class="small mute" style="margin-top:10px">Video clips = AI footage from Higgsfield. Research = reading Instagram with Apify.</p></div>
      <div class="card"><h2>Credits to dollars</h2>
        <div class="rate" style="margin-top:10px"><div class="eq">1 credit = $${hf.usd_per_credit ?? '?'}</div>${hf.pack_usd ? `<div class="small mute">$${hf.pack_usd} / ${full(hf.pack_credits)} credits<br>checked ${day(hf.checked)}</div>` : ''}</div>
        <p style="margin-top:12px">${esc(hf.explain || '')}</p>
        <p class="small mute" style="margin-top:8px">Example: a video that used 57 credits cost 57 x $${hf.usd_per_credit} = $${(57 * (hf.usd_per_credit || 0)).toFixed(2)}.</p></div>
    </div>
    ${S.batches.filter((b) => b.cost.lines.length).map((b) => `<div class="card"><h3>${esc(b.title)}</h3><div class="tbl"><table><tr><th>What</th><th>Tool</th><th class="r">Credits</th><th class="r">Dollars</th></tr>
      ${b.cost.lines.map((l) => `<tr><td>${esc(l.what)}</td><td>${esc(l.tool || '')}</td><td class="r">${l.credits != null ? full(l.credits) : ''}</td><td class="r">${usd(l.usd)}</td></tr>`).join('')}</table></div>
      ${b.cost.note ? `<p class="small mute" style="margin-top:10px">${esc(b.cost.note)}</p>` : ''}</div>`).join('')}
  </div>`;
};

VIEW.how = () => {
  const a = S.account, br = a.brand || {}, steps = [
    ['search', 'Look at competitors', 'A tool called Apify reads the reels of pages like ours and finds the ones that blew up. It costs about $1 to $5.'],
    ['chart', 'Read our own numbers', 'Which of our reels got the most plays? Which got the least? We write down what we see.'],
    ['plan', 'Plan the batch', `First ${S.learn.test_until} videos: a wide test of many ideas. After that: 70% proven, 20% next door, 10% wild.`],
    ['video', 'Make the videos', 'Higgsfield makes the video, the voice and the music with AI, in the look of the brand. Nobody films anything.'],
    ['loop', 'Review, post, repeat', 'We check every video on this page, post them, wait a few days and start again.']];
  return `<div class="page-head"><h1>How it works</h1><p>One loop, about once a week. Five steps.</p></div>
  <div class="steps">${steps.map(([ic, t, d], i) => `<div class="step"><div class="ic">${icon(ic)}</div><div class="k">Step ${i + 1}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  <div class="two" style="margin-top:18px">
    <div class="card"><h2>The brand style</h2><p class="small mute">Every video and this page use the same colors and font.</p>
      <div class="sw">${Object.entries(br.colors || {}).map(([k, v]) => `<div><i style="background:${esc(v)}"></i><span><b style="font-weight:600">${esc(cap1(k))}</b><br>${esc(v)}</span></div>`).join('')}</div>
      ${br.font ? `<div style="margin-top:18px"><span class="lbl">Font</span><div class="fontdemo">${esc(br.font)}</div></div>` : ''}
      ${br.look ? `<div style="margin-top:16px"><span class="lbl">The look</span><p>${esc(br.look)}</p></div>` : ''}</div>
    <div class="card"><h2>The business</h2><p style="margin-top:8px">${esc(a.business || '')}</p>
      ${a.goal ? `<div style="margin-top:14px"><span class="lbl">The goal</span><p>${esc(a.goal)}</p></div>` : ''}
      ${(a.competitors || []).length ? `<div style="margin-top:14px"><span class="lbl">Pages we watch</span><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">${a.competitors.map((c) => `<a class="chip" href="https://www.instagram.com/${esc(c)}/" target="_blank" rel="noopener">@${esc(c)}</a>`).join('')}</div></div>` : ''}</div>
  </div>`;
};

// ---------- player
function openItem(kind, a, b) {
  let d;
  if (kind === 'p') {
    const p = postBy(a); if (!p) return;
    d = { title: cap1(p.hook), video: p.video, cover: p.cover, caption: p.caption, why: p.why, share: p.share, batch: p.batch_title, batchId: p.batch_id, lives: [p], folder: p.folder };
  } else {
    const bt = S.batches.find((x) => x.id === a), v = videoBy(a, b); if (!v) return;
    d = { title: v.title || v.hook, hook: v.title ? v.hook : null, video: v.video, cover: vidCover(v), caption: v.caption, why: v.why, share: v.share, batch: bt.title, batchId: bt.id, lives: v.live, folder: v.folder, usd: v.usd, seconds: v.seconds, note: v.note, source: v.source, state: vidState(v, bt), hasBatch: true };
  }
  const l0 = d.lives[0];
  const media = d.video ? `<video src="${esc(d.video)}" ${d.cover ? `poster="${esc(d.cover)}"` : ''} controls autoplay playsinline></video>`
    : (d.cover ? `<img src="${esc(d.cover)}" alt="">` : placeholder(d.state === 'planned' ? 'Planned' : 'Being made', 'This video is not ready yet.'))
      + (d.cover ? `<div class="nofile">${d.state === 'being made' || d.state === 'ready' ? 'The video is being made.' : 'The video file is not on this computer.'}${l0 ? ` <a href="${esc(l0.url)}" target="_blank" rel="noopener">Watch it on Instagram</a>` : ''}</div>` : '');
  const nums = d.lives.map((l) => `<div><div class="mnums"><div><b>${short(l.plays)}</b><span>plays</span></div><div><b>${full(l.likes)}</b><span>likes</span></div><div><b>${full(l.shares)}</b><span>shares</span></div><div><b>${full(l.saves)}</b><span>saves</span></div></div>
    <p class="small mute" style="margin-top:6px">Live since ${day(l.date)} · <b style="color:var(--ink);font-weight:600">${xText(l.x)}</b> · <a href="${esc(l.url)}" target="_blank" rel="noopener">Open on Instagram</a></p></div>`).join('');
  $('#modal').innerHTML = `<div class="sheet"><button class="x" data-close aria-label="Close">×</button><div class="media">${media}</div>
    <div class="info"><h2>${esc(d.title)}</h2>
      ${nums || `<p class="small mute">${{ ready: 'Ready. Not posted yet.', 'being made': 'Being made.', planned: 'Planned.', off: 'Not on the page now.' }[d.state] || ''}</p>`}
      ${d.batch ? `<div><span class="lbl">Batch</span><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><a href="#batches" data-goto="${esc(d.batchId)}">${esc(d.batch)}</a>${tag(d.share)}</div></div>` : ''}
      ${d.hook ? `<div><span class="lbl">First line</span><p>“${esc(d.hook)}”</p></div>` : ''}
      ${d.why ? `<div><span class="lbl">Why we made it</span><p class="pre">${esc(d.why)}</p></div>` : ''}
      ${d.source && d.source.label ? `<div><span class="lbl">Where the idea came from</span><p class="pre">${d.source.url ? `<a href="${esc(d.source.url)}" target="_blank" rel="noopener">${esc(d.source.label)}</a>` : esc(d.source.label)}</p></div>` : ''}
      ${d.hasBatch ? `<div><span class="lbl">Cost</span><p>${usd(d.usd)}${d.seconds ? ` · ${esc(d.seconds)} seconds` : ''}</p>${d.note ? `<p class="small mute">${esc(d.note)}</p>` : ''}</div>` : ''}
      ${d.caption ? `<div><span class="lbl">Caption</span><p class="pre">${esc(d.caption)}</p></div>` : ''}
    </div></div>`;
  $('#modal').hidden = false; document.body.style.overflow = 'hidden';
}
function closeModal() { const m = $('#modal'); if (m.hidden) return; m.innerHTML = ''; m.hidden = true; document.body.style.overflow = ''; }

document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('[data-close]') || t === $('#modal')) return closeModal();
  const g = t.closest('[data-goto]');
  if (g) { e.preventDefault(); closeModal(); OPEN.add(g.dataset.goto); if (location.hash !== '#batches') { history.pushState(null, '', '#batches'); } route(); const el = document.getElementById('b-' + g.dataset.goto); if (el) el.scrollIntoView(); return; }
  const o = t.closest('[data-open]'); if (o) { const [k, a, b] = o.dataset.open.split('|'); return openItem(k, a, b); }
  const n = t.closest('[data-next]'); if (n && !n.disabled) { withNext = n.dataset.next === '1'; return route(); }
  const m = t.closest('[data-more]'); if (m) { OPEN.add(m.dataset.more); const y = scrollY; route(); return scrollTo(0, y); }
  if (t.closest('[data-allrank]')) { allRank = true; const y = scrollY; route(); scrollTo(0, y); }
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

load().catch((e) => { $('#main').innerHTML = `<p class="loading">No data for the account “${esc(ACCOUNT)}”. Run: python3 tools/build_data.py ${esc(ACCOUNT)}</p>`; console.error(e); });
