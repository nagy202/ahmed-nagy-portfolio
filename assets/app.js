(() => {
const S = window.SITE;
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let L = 'ar'; try { const s = localStorage.getItem('an_lang'); if (s === 'en' || s === 'ar') L = s; } catch (e) {}
const t = (ar, en) => L === 'ar' ? ar : en;
const nm = w => t(w.ar, w.en);
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const WORK = S.work.filter(w => w.id !== 'flag');
let CAT = 'all';

/* muted loops play only while on screen */
const vio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.muted = true; v.play().then(() => v.closest('.card,.ftvid,figure')?.classList.add('on')).catch(() => {}); }
  else v.pause();
}), { rootMargin: '150px' });
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .08 });

function render() {
  $('#stats').innerHTML = S.stats.map(s => `<div><dt>${L === "ar" ? s.p + s.n : s.n + s.p}</dt><dd>${esc(t(s.ar, s.en))}</dd></div>`).join('');

  const names = S.clients.map(c => `<span>${esc(c)}</span>`).join('');
  $('#clients').innerHTML = names + names;

  const count = k => k === 'all' ? WORK.length : WORK.filter(w => w.cat === k).length;
  $('#chips').innerHTML = S.cats.map(c => `<button class="chip" type="button" data-k="${c.k}" aria-pressed="${c.k === CAT}">${esc(t(c.ar, c.en))}<span class="n">${count(c.k)}</span></button>`).join('');
  $$('.chip').forEach(b => b.onclick = () => { CAT = b.dataset.k; $$('.chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.k === CAT)); filter(); });

  /* in touch screens, only the first cards autoplay to save data */
  $('#grid').innerHTML = WORK.map((w, i) => `<button class="card rv${w.wide ? ' wide' : ''}" type="button" data-play="${w.id}" data-cat="${w.cat}" aria-label="${esc(nm(w))}">
    <img src="media/${w.id}_poster.jpg" alt="" loading="lazy">
    ${fine || i < 4 ? `<video data-src="media/${w.id}_loop.mp4" muted loop playsinline preload="none"></video>` : ''}
    <span class="d">${w.dur}</span>
    <span class="cap"><span class="t">${esc(nm(w))}</span><span class="r">${esc(t(w.rar, w.ren))}</span></span></button>`).join('');

  $('#aigrid').innerHTML = S.ai.map(a => `<figure class="rv"><img src="media/${a.id}_poster.jpg" alt="" loading="lazy"><video data-src="media/${a.id}.mp4" muted loop playsinline preload="none"></video><figcaption>${esc(nm(a))}</figcaption></figure>`).join('');

  $('#roles').innerHTML = S.roles.map(r => `<li class="rv"><span class="y">${r.y}</span><div><b>${esc(t(r.ar, r.en))}</b><span class="p">${esc(t(r.par, r.pen))}</span><p>${esc(t(r.dar, r.den))}</p></div></li>`).join('');
  $('#awards').innerHTML = S.awards.map(a => `<li class="rv"><span class="y">${a.y}</span><div><b>${esc(t(a.ar, a.en))}</b><p>${esc(t(a.dar, a.den))}</p></div></li>`).join('');

  $('#mosaic').innerHTML = S.photos.map(id => `<button type="button" class="rv" data-img="media/${id}.jpg" aria-label="${t('كبّر الصورة', 'Open photo')}"><img src="media/${id}.jpg" alt="${t('صورة من تصوير أحمد ناجي', 'Photo by Ahmed Nagy')}" loading="lazy"></button>`).join('');

  $('#faqList').innerHTML = S.faq.map(q => `<details><summary>${esc(t(q.qa, q.qe))}<i class="ph ph-plus" aria-hidden="true"></i></summary><p>${esc(t(q.aa, q.ae))}</p></details>`).join('');

  $$('video[data-src]').forEach(v => vio.observe(v));
  $$('.rv:not(.in)').forEach(el => rio.observe(el));
  $$('[data-play]').forEach(b => b.onclick = () => openPlayer(b.dataset.play));
  $$('[data-img]').forEach(b => b.onclick = () => { $('#lbxImg').src = b.dataset.img; $('#lbx').showModal(); });
  filter();
}
function filter() { $$('#grid [data-cat]').forEach(el => el.classList.toggle('out', CAT !== 'all' && el.dataset.cat !== CAT)); }

/* player */
const dlg = $('#player'), pv = $('#plVideo');
function openPlayer(id) {
  const w = S.work.find(x => x.id === id); if (!w) return;
  $('#plTitle').textContent = nm(w);
  $('#plDesc').textContent = w.dar ? t(w.dar, w.den) : '';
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

/* nav: solid after the hero, hides while scrolling down */
const nav = $('.nav'); let lastY = 0, tick = false;
addEventListener('scroll', () => { if (tick) return; tick = true; requestAnimationFrame(() => {
  const y = scrollY; nav.classList.toggle('solid', y > 80); nav.classList.toggle('hide', y > lastY && y > innerHeight); lastY = y; tick = false; }); }, { passive: true });

/* language */
function applyLang() {
  const h = document.documentElement; h.lang = L; h.dir = L === 'ar' ? 'rtl' : 'ltr';
  document.title = t('أحمد ناجي | مخرج ومصوّر في الإمارات', 'Ahmed Nagy | Filmmaker in the UAE');
  $$('[data-ar]').forEach(el => el.textContent = el.dataset[L]);
  $('.me').alt = t('أحمد ناجي شايل كاميرا سينما على كتفه', 'Ahmed Nagy with a cinema camera on his shoulder');
  const b = $('#lang'); b.textContent = L === 'ar' ? 'EN' : 'ع'; b.setAttribute('aria-label', L === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  const href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t(S.waMsg.ar, S.waMsg.en))}`;
  $$('a.wa').forEach(a => { a.href = href; a.target = '_blank'; a.rel = 'noopener'; });
  render();
}
$('#lang').onclick = () => { L = L === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('an_lang', L); } catch (e) {} applyLang(); };
applyLang();

/* featured loop */
const fv = $('.ftvid video'); if (fv) vio.observe(fv);
})();
