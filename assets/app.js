(() => {
const S = window.SITE;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let L = 'ar'; try { const s = localStorage.getItem('an_lang'); if (s === 'en' || s === 'ar') L = s; } catch (e) {}
const t = (ar, en) => L === 'ar' ? ar : en;
const name = w => t(w.ar, w.en);

/* tracks, top to bottom like an editor: V4 V3 V2 V1 */
const TRACKS = [
  { k: 'sports', v: 'V4', ar: 'رياضة', en: 'Sports' },
  { k: 'brands', v: 'V3', ar: 'براندات', en: 'Brands' },
  { k: 'events', v: 'V2', ar: 'فعاليات وتراث', en: 'Events' },
  { k: 'films',  v: 'V1', ar: 'أفلام', en: 'Films' }
];
const COLOR = k => `var(--${k})`;
const secs = d => { const [m, s] = d.split(':').map(Number); return m * 60 + s; };
const WORK = S.work;

/* ---------- WhatsApp links ---------- */
function waHref(extra) {
  const msg = t(S.waMsg.ar, S.waMsg.en) + (extra ? ' ' + extra : '');
  return `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;
}
function setWa() { document.querySelectorAll('a.wa').forEach(a => { if (!a.dataset.clip) a.href = waHref(); a.target = '_blank'; a.rel = 'noopener'; }); }

/* ---------- timeline layout ---------- */
const lane = $('#lane'), rail = $('#rail'), tracksEl = $('#tracks'), ruler = $('#ruler'), wave = $('#wave');
const edit = $('.edit'), stick = $('.stick');
let X = [], Wd = [], RT = [], TOTAL = 0, REAL = 0, active = -1, PH = 0, START = 0;

function layout() {
  const mobile = innerWidth < 900;
  const k = mobile ? .62 : 1;
  let x = 0, rt = 0; X = []; Wd = []; RT = [];
  WORK.forEach(w => { const d = secs(w.dur); const wd = Math.round((90 + Math.sqrt(d) * 22) * k); X.push(x); Wd.push(wd); RT.push(rt); x += wd; rt += d; });
  TOTAL = x; REAL = rt;
  rail.style.width = TOTAL + 'px';

  $('#heads').innerHTML = `<div class="h r"></div>` + TRACKS.map(tr => `<div class="h" style="--c:${COLOR(tr.k)}"><b>${tr.v}</b><i></i><span>${esc(t(tr.ar, tr.en))}</span></div>`).join('') + `<div class="h a"><b>A1</b><span>${t('صوت', 'Audio')}</span></div>`;
  tracksEl.innerHTML = TRACKS.map(tr => `<div class="track" data-k="${tr.k}">` +
    WORK.map((w, i) => w.cat !== tr.k ? '' : `<button class="clip" type="button" data-i="${i}" style="left:${X[i]}px;width:${Wd[i] - 2}px;--c:${COLOR(w.cat)};--img:url(media/${w.id}_poster.jpg)" aria-label="${esc(name(w))}"><span>${esc(name(w))}</span></button>`).join('') +
    `</div>`).join('');
  tracksEl.querySelectorAll('.clip').forEach(b => b.onclick = () => seek(+b.dataset.i));

  ruler.innerHTML = WORK.map((w, i) => `<span style="left:${X[i]}px">${tc(RT[i])}</span>`).join('');

  // waveform: one bar every 3px, shaped per clip
  const dpr = Math.min(devicePixelRatio || 1, 2), h = mobile ? 28 : 40;
  wave.width = TOTAL * dpr; wave.height = h * dpr; wave.style.width = TOTAL + 'px'; wave.style.height = h + 'px';
  const g = wave.getContext('2d'); g.scale(dpr, dpr); g.fillStyle = '#8A93A1';
  WORK.forEach((w, i) => {
    let seed = [...w.id].reduce((a, c) => a + c.charCodeAt(0), 0);
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let px = X[i] + 2; px < X[i] + Wd[i] - 2; px += 3) {
      const env = Math.sin(((px - X[i]) / Wd[i]) * Math.PI) * .6 + .4;
      const a = Math.max(.08, rnd() * env) * (h - 6);
      g.fillRect(px, (h - a) / 2, 2, a);
    }
  });

  PH = lane.clientWidth * (mobile ? .25 : .3);
  lane.style.setProperty('--ph', PH + 'px');
  START = 12;
  edit.style.height = (stick.offsetHeight + TOTAL * (mobile ? 1.4 : 1.1)) + 'px';
  active = -1; update();
}
const pad = n => String(n).padStart(2, '0');
function tc(s) { const f = Math.floor((s % 1) * 25); s = Math.floor(s); return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`; }

function progress() {
  const top = edit.offsetTop, range = edit.offsetHeight - stick.offsetHeight;
  return Math.min(1, Math.max(0, (scrollY - top) / Math.max(range, 1)));
}
function update() {
  const p = progress();
  const pos = START + p * (TOTAL - START - 2);
  rail.style.transform = `translateX(${PH - pos}px)`;
  let i = X.findIndex((x, k) => pos >= x && pos < x + Wd[k]); if (i < 0) i = WORK.length - 1;
  const frac = (pos - X[i]) / Wd[i];
  $('#tc').textContent = tc(RT[i] + frac * secs(WORK[i].dur));
  if (i !== active) setActive(i);
}
let ticking = false;
addEventListener('scroll', () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { update(); ticking = false; }); }, { passive: true });

/* ---------- monitor + clip info ---------- */
const vA = $('#vA'), vB = $('#vB'); let front = vA;
function setActive(i) {
  active = i; const w = WORK[i];
  tracksEl.querySelectorAll('.clip').forEach(c => c.classList.toggle('on', +c.dataset.i === i));
  const back = front === vA ? vB : vA;
  back.poster = `media/${w.id}_poster.jpg`; back.src = `media/${w.id}_loop.mp4`; back.muted = true;
  const show = () => { back.classList.add('on'); front.classList.remove('on'); const old = front; front = back; setTimeout(() => { if (old !== front) old.pause(); }, 400); };
  back.play().then(show).catch(show);
  const cat = TRACKS.find(tr => tr.k === w.cat);
  const ci = $('.clipinfo'); ci.classList.remove('swap'); void ci.offsetWidth; ci.classList.add('swap');
  const lab = $('#ciLabel'); lab.textContent = t(cat.ar, cat.en); lab.style.setProperty('--c', COLOR(w.cat));
  $('#ciTitle').textContent = name(w);
  const d = $('#ciDesc'); d.textContent = w.dar ? t(w.dar, w.den) : ''; d.hidden = !w.dar;
  $('#ciDur').textContent = w.dur;
  $('#ciType').textContent = t(w.rar, w.ren);
  const wa = document.querySelector('.acts .wa'); wa.dataset.clip = '1';
  wa.href = waHref(t(`شفت "${w.ar}" وعايز حاجة زيه.`, `I saw "${w.en}" and want something like it.`));
}
function seek(i) {
  const top = edit.offsetTop, range = edit.offsetHeight - stick.offsetHeight;
  const pos = X[i] + Wd[i] * .35;
  const p = (pos - START) / (TOTAL - START - 2);
  scrollTo({ top: top + p * range, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
$('#screen').onclick = () => openPlayer(WORK[active].id);
$('#ciPlay').onclick = () => openPlayer(WORK[active].id);

/* ---------- player + lightbox ---------- */
const dlg = $('#player'), pv = $('#plVideo');
function openPlayer(id) {
  const w = WORK.find(x => x.id === id) || S.ai.find(x => x.id === id); if (!w) return;
  $('#plTitle').textContent = name(w);
  pv.poster = `media/${id}_poster.jpg`; pv.src = `media/${id}.mp4`;
  dlg.showModal(); pv.play().catch(() => {});
}
function closePlayer() { pv.pause(); pv.removeAttribute('src'); pv.load(); if (dlg.open) dlg.close(); }
$('#plClose').onclick = closePlayer;
dlg.addEventListener('cancel', e => { e.preventDefault(); closePlayer(); });
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('plbody')) closePlayer(); });
const lbx = $('#lbx');
$('#lbxClose').onclick = () => lbx.close();
lbx.addEventListener('click', e => { if (e.target === lbx || e.target.classList.contains('plbody')) lbx.close(); });

/* ---------- bins ---------- */
let CAT = 'all';
const play = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '150px' });
function renderBins() {
  const cats = [{ k: 'all', ar: 'الكل', en: 'All' }, ...TRACKS.slice().reverse()];
  const count = k => k === 'all' ? WORK.length : WORK.filter(w => w.cat === k).length;
  $('#filters').innerHTML = cats.map(c => `<button class="filter" type="button" data-k="${c.k}" aria-pressed="${c.k === CAT}" style="--c:${c.k === 'all' ? 'var(--ink)' : COLOR(c.k)}"><i></i>${esc(t(c.ar, c.en))}<span class="n">${count(c.k)}</span></button>`).join('');
  document.querySelectorAll('.filter').forEach(b => b.onclick = () => { CAT = b.dataset.k; document.querySelectorAll('.filter').forEach(x => x.setAttribute('aria-pressed', x.dataset.k === CAT)); document.querySelectorAll('.item').forEach(it => it.classList.toggle('out', CAT !== 'all' && it.dataset.cat !== CAT)); });
  $('#binCount').textContent = `${WORK.length} ${t('عنصر', 'items')}`;
  $('#bingrid').innerHTML = WORK.map(w => `<button class="item" type="button" data-id="${w.id}" data-cat="${w.cat}"><span class="thumb" style="--c:${COLOR(w.cat)}"><img src="media/${w.id}_poster.jpg" alt="" loading="lazy"><video muted loop playsinline preload="none"></video><span class="dur mono">${w.dur}</span></span><span class="nm">${esc(name(w))}</span><span class="ty">${esc(t(w.rar, w.ren))}</span></button>`).join('');
  document.querySelectorAll('.item').forEach(it => {
    const v = it.querySelector('video');
    it.addEventListener('pointerenter', () => { if (!v.src) v.src = `media/${it.dataset.id}_loop.mp4`; v.play().catch(() => {}); });
    it.addEventListener('pointerleave', () => v.pause());
    it.onclick = () => openPlayer(it.dataset.id);
  });
  $('#aigrid').innerHTML = S.ai.map(a => `<figure><span class="thumb"><img src="media/${a.id}_poster.jpg" alt="" loading="lazy"><video data-src="media/${a.id}.mp4" muted loop playsinline preload="none"></video></span><figcaption>${esc(name(a))}</figcaption></figure>`).join('');
  document.querySelectorAll('#aigrid video').forEach(v => play.observe(v));
  $('#stillsGrid').innerHTML = S.photos.map(id => `<button type="button" data-img="media/${id}.jpg" aria-label="${t('كبّر الصورة', 'Open photo')}"><img src="media/${id}.jpg" alt="${t('صورة من تصوير أحمد ناجي', 'Photo by Ahmed Nagy')}" loading="lazy"></button>`).join('');
  document.querySelectorAll('[data-img]').forEach(b => b.onclick = () => { $('#lbxImg').src = b.dataset.img; lbx.showModal(); });
  const caret = L === 'ar' ? 'ph-caret-left' : 'ph-caret-right';
  $('#faqList').innerHTML = S.faq.map(q => `<details><summary>${esc(t(q.qa, q.qe))}<i class="ph ${caret}" aria-hidden="true"></i></summary><p>${esc(t(q.aa, q.ae))}</p></details>`).join('');
}

/* ---------- language ---------- */
function applyLang() {
  const html = document.documentElement; html.lang = L; html.dir = L === 'ar' ? 'rtl' : 'ltr';
  document.title = t('أحمد ناجي | مخرج ومونتير في الإمارات والسعودية', 'Ahmed Nagy | Filmmaker and editor in the UAE and Saudi Arabia');
  document.querySelectorAll('[data-ar]').forEach(el => el.textContent = el.dataset[L]);
  const b = $('#lang'); b.textContent = L === 'ar' ? 'EN' : 'ع'; b.setAttribute('aria-label', L === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  setWa(); renderBins(); layout();
}
$('#lang').onclick = () => { L = L === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('an_lang', L); } catch (e) {} applyLang(); };
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(layout, 150); });
const wake = () => front.play().catch(() => {});
addEventListener('pointerdown', wake, { once: true }); addEventListener('touchstart', wake, { once: true, passive: true });

applyLang();
})();
