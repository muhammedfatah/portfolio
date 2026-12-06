/* Portfolio template — behaviour. Content comes from window.SITE (content.js). */
(() => {
const RAW = window.SITE;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ---------- languages ----------
   In content.js any text can be a plain string (same in every language) or an
   object keyed by language code: { fr: '…', en: '…', ar: '…' }. */
const LANGS = RAW.languages && RAW.languages.length ? RAW.languages : ['fr'];
const RTL_LANGS = ['ar', 'he', 'fa', 'ur'];
const LANG_NAMES = { fr: 'FR', en: 'EN', ar: 'ع', es: 'ES', de: 'DE', it: 'IT' };
const isLangMap = o => o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).length > 0 && Object.keys(o).every(k => LANGS.includes(k));
function resolve(o, lang) {
  if (isLangMap(o)) return o[lang] !== undefined ? o[lang] : o[LANGS[0]];
  if (Array.isArray(o)) return o.map(x => resolve(x, lang));
  if (o && typeof o === 'object') { const r = {}; for (const k in o) r[k] = resolve(o[k], lang); return r; }
  return o;
}
let S, U, RTL, LANG, P, CATS;
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const FONT = 'Rubik, system-ui, sans-serif';

/* ---------- background texture ----------
   128px tile: every pixel is pure white (≈40%) or black, with a low random
   alpha, no blur. Tiled at 35% opacity over the navy gradient. */
(() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), d = x.createImageData(128, 128), A = [10, 10, 10, 21, 21, 21, 52, 52, 52, 79];
  for (let k = 0; k < d.data.length; k += 4) { const v = Math.random() < .4 ? 255 : 0; d.data[k] = d.data[k + 1] = d.data[k + 2] = v; d.data[k + 3] = A[Math.random() * A.length | 0]; }
  x.putImageData(d, 0, 0); document.documentElement.style.setProperty('--noise', `url(${c.toDataURL()})`);
})();

/* ---------- tool stickers ----------
   In content.js a tool is a key below, any short text ('Fg'), or
   { img: 'img/logo.svg' } to use your own file. */
const rays = [38, 29, 36, 27, 38, 30, 35, 28, 38, 29, 36, 27].map((l, i) => { const a = i * Math.PI / 6 + .12, c = Math.cos(a), s = Math.sin(a); return `M${(c * 7).toFixed(1)} ${(s * 7).toFixed(1)}L${(c * l).toFixed(1)} ${(s * l).toFixed(1)}`; }).join('');
const TOOLS = {
  ps: { bg: '#1e2b38', fg: '#a3c4e0', t: 'Ps' },
  ai: { bg: '#3a2310', fg: '#f09a2c', t: 'Ai' },
  ae: { bg: '#221a3a', fg: '#b8a4ee', t: 'Ae' },
  pr: { bg: '#27173a', fg: '#d6a2ee', t: 'Pr' },
  claude: { bg: '#3a1f14', fg: '#e8835c', svg: `<path d="${rays}" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>` },
  chatgpt: { bg: '#14120f', fg: '#efe6d2', svg: [0, 60, 120, 180, 240, 300].map(a => `<rect x="-12" y="-37" width="24" height="46" rx="12" transform="rotate(${a})" fill="none" stroke="currentColor" stroke-width="5"/>`).join('') },
  magnific: { bg: '#14120f', fg: '#efe6d2', svg: '<path d="M-30 24L-15 -22L0 4L15 -22L30 24Z" fill="currentColor" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>' }
};
function toolTile(b, tool) {
  if (tool && tool.img) { b.style.removeProperty('--bg'); b.innerHTML = `<img src="${esc(tool.img)}" alt="">`; return; }
  const k = String(tool || '').toLowerCase(), T = TOOLS[k] || { t: tool || '' };
  T.bg ? b.style.setProperty('--bg', T.bg) : b.style.removeProperty('--bg');
  T.fg ? b.style.setProperty('--fg', T.fg) : b.style.removeProperty('--fg');
  b.innerHTML = T.svg ? `<svg viewBox="-42 -42 84 84">${T.svg}</svg>` : esc(T.t);
}

/* ---------- fill the page from content.js ---------- */
const set = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
const title = (id, t) => { $('#' + id + ' .pt').textContent = t; };
function fill() {
document.documentElement.lang = LANG; document.documentElement.dir = RTL ? 'rtl' : 'ltr'; document.title = S.title;
P = S.work.projects; CATS = [['all', S.work.all], ...S.work.cats];

set('nm', S.name);
$('#av').outerHTML = S.avatar ? `<img class="av" id="av" src="${esc(S.avatar)}" alt="">` : `<span class="av" id="av">${esc(S.name.trim()[0] || '')}</span>`;
$$('#nav a[data-s]').forEach(a => a.textContent = S.nav[a.dataset.s]);
set('kicker', S.hero.kicker); title('htitle', S.name); title('lenspx', S.name);
set('hsub', S.hero.sub); set('cta1', S.hero.cta1); set('cta2', S.hero.cta2);
set('hcount', S.hero.clientsLabel); set('hmusic', S.hero.musicPlay);
$$('#collage .ico b').forEach((b, i) => toolTile(b, S.hero.tools[i]));
title('wtitle', S.work.title); set('wsub', S.work.sub);
title('atitle', S.about.title);
$('#aps').innerHTML = S.about.paragraphs.map(p => `<p>${esc(p)}</p>`).join('');
$('#stats').innerHTML = S.about.stats.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
set('svct', S.about.servicesTitle);
$('#chips').innerHTML = S.about.services.map(s => `<span>${esc(s)}</span>`).join('');
set('jt', S.about.journeyTitle);
$('#tl').innerHTML = S.about.jobs.map(j => `<li><i class="bdg">${j.logo ? `<img src="${esc(j.logo)}" alt="" loading="lazy">` : esc(j.co.trim()[0] || '')}</i><div><h5><bdi>${esc(j.co)}</bdi> <span class="pl">/ ${esc(j.place)}</span></h5><em class="rl">${esc(j.role)}</em><p class="ds">${esc(j.desc)}</p><time>${esc(j.time)}</time></div></li>`).join('');
set('edu', S.about.edu);
title('ctitle', S.contact.title); set('cp', S.contact.text);
$('#links').innerHTML = S.contact.links.map(([l, v, h]) => `<a href="${esc(h)}"${/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : ''}><span>${esc(l)}</span><small>${esc(v)}</small></a>`).join('');
set('foot', S.footer); set('gpaused', U.paused);
const bandHTML = a => '<span>' + a.map(t => `${esc(t)} <b>★</b>`).join(' ') + '</span>';
[['#band1 div', S.band1], ['#band2 div', S.band2]].forEach(([s, a]) => { const d = $(s); d._src = null; d.innerHTML = bandHTML(a); });
}

/* ---------- pixel headings ----------
   The hidden text is rasterised very small, then every dark pixel becomes a
   square tile with a short extruded edge. */
let grainTile;
function grain() {
  if (grainTile) return grainTile;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), d = x.createImageData(128, 128);
  for (let k = 0; k < d.data.length; k += 4) { const v = Math.random() * 255 | 0; d.data[k] = d.data[k + 1] = d.data[k + 2] = v; d.data[k + 3] = Math.random() * 46 | 0; }
  x.putImageData(d, 0, 0); return grainTile = c;
}
function pixel(h) {
  const text = (h.querySelector('.pt').textContent || '').trim(), cv = h.querySelector('canvas');
  if (!text || !cv) return;
  const ink = h.classList.contains('ink');
  const fs = parseFloat(getComputedStyle(h).fontSize);
  const cell = Math.max(3, Math.round(fs / 12)), rows = Math.round(fs / cell * 1.05);
  const tmp = document.createElement('canvas'), tx = tmp.getContext('2d'), font = `900 ${rows}px ${FONT}`;
  tx.font = font;
  const w = Math.ceil(tx.measureText(text).width) + 8, hh = Math.ceil(rows * 1.8);
  tmp.width = w; tmp.height = hh;
  tx.font = font; tx.direction = RTL ? 'rtl' : 'ltr'; tx.textAlign = 'center'; tx.textBaseline = 'middle'; tx.fillText(text, w / 2, hh / 2);
  const d = tx.getImageData(0, 0, w, hh).data, on = [];
  let x0 = w, x1 = 0, y0 = hh, y1 = 0;
  for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 110) { on.push([x, y]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (!on.length) return;
  const dep = Math.max(3, Math.round(cell * .75)), W = (x1 - x0 + 1) * cell + dep, H = (y1 - y0 + 1) * cell + dep, dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px';
  const g = cv.getContext('2d'); g.scale(dpr, dpr);
  const face = ink ? ['#1d2f55', '#14213d'] : ['#f6f1e7', '#d9cfbd'], side = ink ? '#c9b994' : '#070c1c', gap = Math.max(.6, cell * .1);
  g.fillStyle = side;
  for (let s = dep; s > 0; s--) for (const [x, y] of on) g.fillRect((x - x0) * cell + dep - s * .5, (y - y0) * cell + s, cell, cell);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, face[0]); gr.addColorStop(1, face[1]); g.fillStyle = gr;
  for (const [x, y] of on) g.fillRect((x - x0) * cell + dep, (y - y0) * cell, cell - gap, cell - gap);
  g.fillStyle = ink ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.35)';
  for (const [x, y] of on) g.fillRect((x - x0) * cell + dep, (y - y0) * cell, cell - gap, Math.max(.6, cell * .18));
  g.globalCompositeOperation = 'source-atop'; g.fillStyle = g.createPattern(grain(), 'repeat'); g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
}
const pixAll = () => $$('.px').forEach(pixel);

/* ---------- hero: pins, drop-in, counter, music ---------- */
function pins() {
  const d = $('#desk'), P = S.hero.pins; $$('#desk .pin').forEach(p => p.remove()); if (!P.length) return;
  const path = [...P.keys(), 0].map((i, k) => (k ? 'L' : 'M') + P[i][1] + ' ' + P[i][2]).join('');
  $('#strings').innerHTML = `<path d="${path}" fill="none" stroke="#a8322f" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" opacity=".85"/>`;
  P.forEach(([n, x, y], k) => { const b = document.createElement('button'); b.className = 'pin'; b.style.left = x + '%'; b.style.top = y + '%'; b.style.transitionDelay = (1.2 + k * .12) + 's'; b.innerHTML = `<span>${esc(n)}</span>`; b.setAttribute('aria-label', n); d.appendChild(b); });
}
function dropIn() { $$('#collage .drop').forEach((el, k) => setTimeout(() => el.classList.add('in'), 120 + k * 80)); }
function counter() {
  const n = String(S.hero.clients), box = $('#digits');
  box.innerHTML = [...n].map(() => '<span>0</span>').join('') + '<span class="plus">+</span>';
  const ds = $$('#digits span:not(.plus)'); let t = 0;
  const iv = setInterval(() => { t++; ds.forEach((s, i) => s.textContent = t < 14 ? Math.floor(Math.random() * 10) : n[i]); if (t >= 14) clearInterval(iv); }, 70);
}
const au = $('#music-a'), mu = $('#music'); let playing = false;
if (RAW.music) au.src = RAW.music;
function setMusic(on) {
  playing = on; mu.classList.toggle('on', on); $('#mi').textContent = on ? '❚❚' : '▶'; set('hmusic', on ? S.hero.musicPause : S.hero.musicPlay);
  if (!S.music) return;
  if (on) { au.volume = .6; au.play().catch(() => setMusic(false)); } else au.pause();
}
mu.onclick = () => setMusic(!playing);
mu.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setMusic(!playing); } };

/* ---------- marquee bands: repeat the text until it loops seamlessly ---------- */
function bands() {
  $$('.band>div').forEach(d => {
    const s = d.querySelector('span'); if (!s) return;
    d._src = d._src || s.outerHTML; d.innerHTML = d._src;
    const w = d.firstChild.getBoundingClientRect().width || 600;
    let n = Math.max(2, Math.ceil(innerWidth * 2 / w)); if (n % 2) n++;
    d.innerHTML = d._src.repeat(n); d.style.animationDuration = (n * w / 60) + 's';
  });
}

/* ---------- work grid ---------- */
const catName = k => (CATS.find(c => c[0] === k) || [k, k])[1];
/* placeholder artwork, used until real image paths are given in content.js */
function placeholder(p, k) {
  const c = p.color || '#4664aa', n = String(k + 1).padStart(2, '0');
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${c}'/><stop offset='1' stop-color='#0d1730'/></linearGradient></defs><rect width='800' height='1000' fill='url(#g)'/><circle cx='${200 + k * 90 % 500}' cy='${300 + k * 130 % 300}' r='${180 + k * 37 % 120}' fill='#fff' opacity='.1'/><rect x='40' y='40' width='720' height='920' fill='none' stroke='#fff' stroke-opacity='.25' stroke-width='3'/><text x='400' y='470' text-anchor='middle' font-family='Arial,sans-serif' font-weight='900' font-size='220' fill='#fff' fill-opacity='.85'>${n}</text></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
const imgs = p => (p.images && p.images.length) ? p.images : Array.from({ length: p.count || 4 }, (_, k) => placeholder(p, k));

let cat = 'all';
function drawTabs() { $('#tabs').innerHTML = CATS.map(([k, n]) => `<button role="tab" data-c="${esc(k)}" class="${k === cat ? 'on' : ''}">${esc(n)}<small>${k === 'all' ? P.length : P.filter(p => p.c === k).length}</small></button>`).join(''); }
$('#tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; cat = b.dataset.c; drawTabs(); drawGrid(); };
function drawGrid() {
  const ord = k => CATS.findIndex(c => c[0] === k);
  const list = P.map((p, i) => ({ p, i })).filter(x => cat === 'all' || x.p.c === cat).sort((a, b) => ord(a.p.c) - ord(b.p.c) || a.i - b.i);
  let h = '', prev = null;
  list.forEach(({ p, i }) => {
    if (cat === 'all' && p.c !== prev) { h += `<div class="gh rv">${esc(catName(p.c))}<small>${U.projects(list.filter(x => x.p.c === p.c).length)}</small></div>`; prev = p.c; }
    const im = imgs(p);
    h += `<article class="card rv" data-i="${i}" tabindex="0"><img loading="lazy" decoding="async" src="${esc(im[0])}" alt=""><i class="gl"></i><div class="cap"><h3>${esc(p.n)}</h3><p>${esc(p.s)}</p><small>${U.images(im.length)} · ${esc(p.d || catName(p.c))}</small></div></article>`;
  });
  $('#grid').innerHTML = h; observe();
}
$('#grid').addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openDos(+c.dataset.i); });
$('#grid').addEventListener('keydown', e => { const c = e.target.closest('.card'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openDos(+c.dataset.i); } });

/* ---------- project viewer ---------- */
const dos = $('#dos'), strip = $('#strip'), thumbs = $('#thumbs'); let di = 0, dp = null, list = [], lockUntil = 0;
function openDos(i) {
  dp = P[i]; if (!dp) return; di = 0; list = imgs(dp);
  $('#dinfo').innerHTML = `<small>${esc(U.file)} ${String(i + 1).padStart(2, '0')}</small><h3>${esc(dp.n)}</h3><p class="s">${esc(dp.s)}</p><dl><dt>${esc(U.field)}</dt><dd>${esc(dp.d || '')}</dd><dt>${esc(U.section)}</dt><dd>${esc(catName(dp.c))}</dd><dt>${esc(U.count)}</dt><dd>${U.images(list.length)}</dd><dt>${esc(U.by)}</dt><dd>${esc(S.name)}</dd></dl>`;
  strip.innerHTML = list.map((f, k) => `<img decoding="async" src="${esc(f)}" alt="${esc(dp.n)} ${k + 1}">`).join('');
  thumbs.innerHTML = list.map((f, k) => `<img decoding="async" src="${esc(f)}" data-k="${k}" class="${k ? '' : 'on'}" alt="">`).join('');
  strip.scrollLeft = 0; lockUntil = Date.now() + 900;
  dos.style.setProperty('--tc', dp.color || 'rgb(70,100,170)');
  upd(); dos.classList.add('open'); dos.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  setAuto(!matchMedia('(prefers-reduced-motion: reduce)').matches);
}
function closeDos() { clearTimeout(aT); dos.classList.remove('open'); dos.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
function go(k) {
  if (!dp) return; lockUntil = Date.now() + 900; di = (k + list.length) % list.length;
  const im = strip.children[di]; if (im) strip.scrollTo({ left: im.offsetLeft - (strip.clientWidth - im.clientWidth) / 2, behavior: 'smooth' });
  upd();
}
function upd() {
  $('#dbg').style.backgroundImage = `url("${list[di]}")`; $('#gcount').textContent = `${di + 1} / ${list.length}`;
  [...thumbs.children].forEach((t, k) => t.classList.toggle('on', k === di));
  const t = thumbs.children[di]; if (t) thumbs.scrollTo({ left: t.offsetLeft - (thumbs.clientWidth - t.clientWidth) / 2, behavior: 'smooth' });
}
$('#gn').onclick = () => go(di + 1); $('#gp').onclick = () => go(di - 1);
thumbs.onclick = e => { const t = e.target.closest('img'); if (t) go(+t.dataset.k); };
let sT; strip.addEventListener('scroll', () => { clearTimeout(sT); sT = setTimeout(() => {
  if (Date.now() < lockUntil) return; const mid = strip.scrollLeft + strip.clientWidth / 2; let best = 0, bd = 1e9;
  [...strip.children].forEach((im, k) => { const d = Math.abs(im.offsetLeft + im.clientWidth / 2 - mid); if (d < bd) { bd = d; best = k; } });
  if (best !== di) { di = best; upd(); } }, 120); }, { passive: true });

/* autoplay: advances by itself; a click on the images pauses / resumes */
const AUTO_MS = 3200; let aT = null, autoOn = true;
function bar() { const b = $('#gbar i'); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = autoOn ? `gfill ${AUTO_MS}ms linear forwards` : 'none'; }
function tick() { clearTimeout(aT); if (!autoOn || !dp || list.length < 2) return; bar(); aT = setTimeout(() => { go(di + 1); tick(); }, AUTO_MS); }
function setAuto(on) { autoOn = on; dos.classList.toggle('paused', !on); $('#gplay').textContent = on ? '❚❚' : '▶'; if (on) tick(); else { clearTimeout(aT); bar(); } }
strip.addEventListener('click', () => setAuto(!autoOn));
$('#gplay').onclick = () => setAuto(!autoOn);
['#gn', '#gp', '#thumbs'].forEach(s => $(s).addEventListener('click', () => { if (autoOn) tick(); }));
document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(aT); else if (autoOn && dos.classList.contains('open')) tick(); });
$('#dx').onclick = closeDos; dos.onclick = e => { if (e.target === dos) closeDos(); };
addEventListener('keydown', e => { if (!dos.classList.contains('open')) return; if (e.key === 'Escape') closeDos(); if (e.key === 'ArrowRight') go(di + 1); if (e.key === 'ArrowLeft') go(di - 1); });

/* ---------- reveal on scroll + active nav ---------- */
let io;
function observe() {
  if (!('IntersectionObserver' in window)) { $$('.rv').forEach(e => e.classList.add('in')); return; }
  io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv:not(.in)').forEach(e => io.observe(e));
}
const nio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('#nav a[data-s]').forEach(a => a.classList.toggle('on', a.dataset.s === e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
['home', 'work', 'about', 'contact'].forEach(s => nio.observe(document.getElementById(s)));

/* ---------- share ---------- */
$('#share').onclick = async () => {
  const u = location.href.split('#')[0];
  try { if (navigator.share) { await navigator.share({ title: document.title, url: u }); return; } await navigator.clipboard.writeText(u); $('#share').style.background = '#59d38a'; setTimeout(() => $('#share').style.background = '', 900); } catch (_) {}
};

let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { pixAll(); bands(); }, 180); });

/* ---------- language switch ---------- */
function setLang(l, save) {
  LANG = LANGS.includes(l) ? l : LANGS[0]; RTL = RTL_LANGS.includes(LANG);
  S = resolve(RAW, LANG); U = S.ui;
  if (save) try { localStorage.setItem('lang', LANG); } catch (_) {}
  if (dos.classList.contains('open')) closeDos();
  fill(); set('hmusic', playing ? S.hero.musicPause : S.hero.musicPlay);
  drawTabs(); drawGrid(); pins(); counter(); bands(); pixAll();
  if (document.fonts) document.fonts.load('900 40px Rubik', S.name).then(() => document.fonts.ready).then(() => { pixAll(); bands(); });
  const b = $('#lang'); b.hidden = LANGS.length < 2; b.textContent = LANG_NAMES[LANG] || LANG.toUpperCase();
}
$('#lang').onclick = () => setLang(LANGS[(LANGS.indexOf(LANG) + 1) % LANGS.length], true);
let saved = null; try { saved = localStorage.getItem('lang'); } catch (_) {}
setLang(new URLSearchParams(location.search).get('lang') || saved || LANGS[0]);
dropIn();
})();
