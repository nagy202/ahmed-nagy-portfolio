(() => {
const S = window.SITE;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let L = 'ar'; try { const s = localStorage.getItem('an_lang'); if (s === 'en' || s === 'ar') L = s; } catch (e) {}
const t = (ar, en) => L === 'ar' ? ar : en;
const nm = w => t(w.ar, w.en);
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const WORK = S.work;
const CATS = [{ k: 'all', ar: 'الكل', en: 'All' }, { k: 'films', ar: 'أفلام', en: 'Films' }, { k: 'events', ar: 'فعاليات وتراث', en: 'Events' }, { k: 'brands', ar: 'براندات', en: 'Brands' }, { k: 'sports', ar: 'رياضة', en: 'Sports' }];
const FEATURED = ['flag', 'illusions', 'falcon'];
const FOUR = ['flag', 'runner', 'grounds', 'venice'];
let CAT = 'all';
const n2 = i => String(i).padStart(2, '0');

/* autoplay muted videos only while on screen */
const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.muted = true; v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '200px' });
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .1 });

function render() {
  const byId = id => WORK.find(w => w.id === id);
  $('#four').innerHTML = FOUR.map(id => { const w = byId(id); return `<button type="button" data-play="${id}" class="rv" aria-label="${esc(nm(w))}"><img src="media/${id}_poster.jpg" alt="" loading="lazy"><video data-src="media/${id}_loop.mp4" muted loop playsinline preload="none"></video><span>${esc(nm(w))}</span></button>`; }).join('');

  const count = k => k === 'all' ? WORK.length : WORK.filter(w => w.cat === k).length;
  $('#chips').innerHTML = CATS.map(c => `<button class="chip" type="button" data-k="${c.k}" aria-pressed="${c.k === CAT}">${esc(t(c.ar, c.en))}<span class="n">${count(c.k)}</span></button>`).join('');
  document.querySelectorAll('.chip').forEach(b => b.onclick = () => { CAT = b.dataset.k; document.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.k === CAT)); filter(); });

  $('#cards').innerHTML = FEATURED.map((id, i) => { const w = byId(id); return `<button class="card rv" type="button" data-play="${id}" data-cat="${w.cat}"><span class="media"><img src="media/${id}_poster.jpg" alt="" loading="lazy"><video data-src="media/${id}_loop.mp4" muted loop playsinline preload="none"></video></span><span class="meta"><span class="num">${n2(i + 1)}</span><span><span class="t">${esc(nm(w))}</span><span class="r">${esc(t(w.rar, w.ren))}${t('، ', ', ')}${w.dur}</span></span><i class="ph ph-arrow-${L === 'ar' ? 'up-left' : 'up-right'} go" aria-hidden="true"></i></span></button>`; }).join('');

  const rest = WORK.filter(w => !FEATURED.includes(w.id));
  $('#rows').innerHTML = rest.map((w, i) => `<li data-cat="${w.cat}"><button type="button" data-play="${w.id}" data-peek="${w.id}"><span class="num">${n2(i + 4)}</span><span class="t">${esc(nm(w))}</span><span class="r">${esc(t(w.rar, w.ren))}</span><span class="d">${w.dur}</span></button></li>`).join('');

  $('#aigrid').innerHTML = S.ai.slice(0, 10).map(a => `<figure class="rv"><img src="media/${a.id}_poster.jpg" alt="" loading="lazy"><video data-src="media/${a.id}.mp4" muted loop playsinline preload="none"></video><figcaption>${esc(nm(a))}</figcaption></figure>`).join('');

  $('#mosaic').innerHTML = S.photos.map(id => `<button type="button" data-img="media/${id}.jpg" aria-label="${t('كبّر الصورة', 'Open photo')}"><img src="media/${id}.jpg" alt="${t('صورة من تصوير أحمد ناجي', 'Photo by Ahmed Nagy')}" loading="lazy"></button>`).join('');

  $('#faqList').innerHTML = S.faq.map(q => `<details><summary>${esc(t(q.qa, q.qe))}<i class="ph ph-plus" aria-hidden="true"></i></summary><p>${esc(t(q.aa, q.ae))}</p></details>`).join('');

  document.querySelectorAll('video[data-src]').forEach(v => vio.observe(v));
  document.querySelectorAll('.rv:not(.in)').forEach(el => rio.observe(el));
  document.querySelectorAll('[data-play]').forEach(b => b.onclick = () => openPlayer(b.dataset.play));
  document.querySelectorAll('[data-img]').forEach(b => b.onclick = () => { $('#lbxImg').src = b.dataset.img; $('#lbx').showModal(); });
  bindPeek(); filter();
}
function filter() {
  document.querySelectorAll('#cards [data-cat], #rows [data-cat]').forEach(el => el.classList.toggle('out', CAT !== 'all' && el.dataset.cat !== CAT));
}

/* floating preview over the numbered list (desktop) */
let peek;
function bindPeek() {
  if (!fine) return;
  if (!peek) { peek = document.createElement('div'); peek.className = 'peek'; peek.innerHTML = '<video muted loop playsinline></video>'; document.body.appendChild(peek); }
  const v = peek.querySelector('video');
  document.querySelectorAll('[data-peek]').forEach(b => {
    b.addEventListener('pointerenter', () => { v.src = `media/${b.dataset.peek}_loop.mp4`; v.play().catch(() => {}); peek.classList.add('on'); });
    b.addEventListener('pointermove', e => { peek.style.left = e.clientX + 'px'; peek.style.top = e.clientY + 'px'; });
    b.addEventListener('pointerleave', () => { peek.classList.remove('on'); v.pause(); });
  });
}

/* player */
const dlg = $('#player'), pv = $('#plVideo');
function openPlayer(id) {
  const w = WORK.find(x => x.id === id); if (!w) return;
  if (peek) peek.classList.remove('on');
  $('#plTitle').textContent = nm(w);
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

/* nav: solid after hero, hide on scroll down */
const nav = $('.nav'); let lastY = 0, tick = false;
addEventListener('scroll', () => { if (tick) return; tick = true; requestAnimationFrame(() => {
  const y = scrollY; nav.classList.toggle('solid', y > innerHeight * .6); nav.classList.toggle('hide', y > lastY && y > innerHeight); lastY = y; tick = false; }); }, { passive: true });

/* language */
function applyLang() {
  const h = document.documentElement; h.lang = L; h.dir = L === 'ar' ? 'rtl' : 'ltr';
  document.title = t('أحمد ناجي | مخرج ومصوّر في الإمارات والسعودية', 'Ahmed Nagy | Filmmaker in the UAE and Saudi Arabia');
  document.querySelectorAll('[data-ar]').forEach(el => el.textContent = el.dataset[L]);
  const b = $('#lang'); b.textContent = L === 'ar' ? 'EN' : 'ع'; b.setAttribute('aria-label', L === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  const href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t(S.waMsg.ar, S.waMsg.en))}`;
  document.querySelectorAll('a.wa').forEach(a => { a.href = href; a.target = '_blank'; a.rel = 'noopener'; });
  render();
}
$('#lang').onclick = () => { L = L === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('an_lang', L); } catch (e) {} applyLang(); };
applyLang();
})();
