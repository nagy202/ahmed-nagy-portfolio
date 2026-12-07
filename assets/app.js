(() => {
const S = window.SITE;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let L = 'ar'; try { const s = localStorage.getItem('an_lang'); if (s === 'en' || s === 'ar') L = s; } catch (e) {}
let CAT = 'all';
const t = o => o[L];

/* ---------- observers ---------- */
const reveal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); } }), { threshold: .12 });
const vids = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.muted = true; v.play().catch(() => {}); }
  else v.pause();
}), { rootMargin: '200px' });

/* ---------- render ---------- */
function tile(w, cls) {
  const shape = w.wide ? 'h' : 'v';
  if (w.big) return `<button class="tile v big rv" type="button" data-play="${w.id}" data-cat="${w.cat}" aria-label="${esc((L === 'ar' ? 'شغّل ' : 'Play ') + t({ar: w.ar, en: w.en}))}">
    <video data-src="media/${w.id}_loop.mp4" poster="media/${w.id}_poster.jpg" muted loop playsinline preload="none"></video>
    <span class="badge caption-3">${L === 'ar' ? 'جديد' : 'New'}</span>
    <span class="meta"><span><span class="t heading-5">${esc(t({ar: w.ar, en: w.en}))}</span><span class="r body-5">${esc(t({ar: w.dar, en: w.den}))}</span><span class="play button-sm"><i class="ph-fill ph-play" aria-hidden="true"></i>${L === 'ar' ? 'شغّل بالصوت' : 'Play with sound'}</span></span><span class="dur caption-3">${esc(w.dur)}</span></span>
  </button>`;
  return `<button class="tile ${shape} ${cls || ''} rv" type="button" data-play="${w.id}" data-cat="${w.cat}" aria-label="${esc((L === 'ar' ? 'شغّل ' : 'Play ') + t({ar: w.ar, en: w.en}))}">
    <video data-src="media/${w.id}_loop.mp4" poster="media/${w.id}_poster.jpg" muted loop playsinline preload="none"></video>
    <span class="meta"><span><span class="t title-3">${esc(t({ar: w.ar, en: w.en}))}</span><span class="r caption-4">${esc(t({ar: w.rar, en: w.ren}))}</span></span><span class="dur caption-3"><i class="ph-fill ph-play" aria-hidden="true"></i>${esc(w.dur)}</span></span>
  </button>`;
}
function render() {
  const f = S.work.find(w => w.featured);
  $('#featured').innerHTML = `<button class="tile feat rv" type="button" data-play="${f.id}" data-cat="${f.cat}">
    <video data-src="media/${f.id}_loop.mp4" poster="media/${f.id}_poster.jpg" muted loop playsinline preload="none"></video>
    <span class="meta"><span class="caption-4 muted">${esc(t({ar: f.rar, en: f.ren}))}${L === 'ar' ? '، ' : ', '}${esc(f.dur)}</span><span class="heading-4" style="display:block;margin-top:4px">${esc(t({ar: f.ar, en: f.en}))}</span><span class="body-3 muted" style="display:block;margin-top:8px">${esc(t({ar: f.dar, en: f.den}))}</span><span class="play button-sm"><i class="ph-fill ph-play" aria-hidden="true"></i>${L === 'ar' ? 'شاهد الفيلم كامل' : 'Watch the full film'}</span></span>
  </button>`;
  $('#duo').innerHTML = S.work.filter(w => !w.featured && w.wide).map(w => tile(w)).join('');
  $('#grid').innerHTML = S.work.filter(w => !w.featured && !w.wide).map(w => tile(w)).join('') +
    `<a class="tile v ask rv wa" href="https://wa.me/${S.whatsapp}"><span class="askin"><i class="ph ph-chat-circle-text" aria-hidden="true"></i><span class="heading-5">${L === 'ar' ? 'عندك فكرة فيلم؟' : 'Got a film idea?'}</span><span class="body-3 muted">${L === 'ar' ? 'ابعتها على واتساب وهرد عليك بأسئلة وعرض سعر.' : 'Send it on WhatsApp and I will reply with questions and a quote.'}</span><span class="btn btn-primary button-sm"><i class="ph-fill ph-whatsapp-logo" aria-hidden="true"></i>${L === 'ar' ? 'ابعت فكرتك' : 'Send your idea'}</span></span></a>`;
  const count = k => k === 'all' ? S.work.length : S.work.filter(w => w.cat === k).length;
  $('#chips').innerHTML = S.cats.map(c => `<button class="chip button-sm" type="button" data-k="${c.k}" aria-pressed="${c.k === CAT}">${esc(t(c))}<span class="n">${count(c.k)}</span></button>`).join('');
  document.querySelectorAll('.chip').forEach(b => b.onclick = () => setCat(b.dataset.k));

  $('#aigrid').innerHTML = S.ai.map(a => `<figure class="rv"><video data-src="media/${a.id}.mp4" poster="media/${a.id}_poster.jpg" muted loop playsinline preload="none"></video>
    <span class="badge caption-3"><i class="ph ph-sparkle" aria-hidden="true"></i>AI</span><figcaption class="caption-1">${esc(t(a))}</figcaption></figure>`).join('');

  const ph = id => `<button type="button" data-img="media/${id}.jpg" aria-label="${L === 'ar' ? 'كبّر الصورة' : 'Open photo'}"><img src="media/${id}.jpg" alt="${L === 'ar' ? 'صورة من تصوير أحمد ناجي' : 'Photo by Ahmed Nagy'}"></button>`;
  const a = S.photos.slice(0, 14), b = S.photos.slice(14);
  $('#row1').innerHTML = [...a, ...a].map(ph).join('');
  $('#row2').innerHTML = [...b, ...b].map(ph).join('');
  document.querySelectorAll('[data-img]').forEach(x => x.onclick = () => openImg(x.dataset.img));

  $('#faqList').innerHTML = S.faq.map(q => `<details class="rv"><summary class="title-2">${esc(L === 'ar' ? q.qa : q.qe)}<i class="ph ph-plus" aria-hidden="true"></i></summary><p class="body-3">${esc(L === 'ar' ? q.aa : q.ae)}</p></details>`).join('');

  $('#tagline').innerHTML = S.tagline[L].map(w => `<span class="w">${esc(w)}</span>`).join(' ');

  applyFilter(false);
  document.querySelectorAll('.tile video, .aigrid video').forEach(v => vids.observe(v));
  document.querySelectorAll('.rv:not(.in)').forEach(el => reveal.observe(el));
  document.querySelectorAll('[data-play]').forEach(b => b.onclick = () => openPlayer(b.dataset.play));
  bindTagline();
  const href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t(S.waMsg))}`;
  document.querySelectorAll('.wa').forEach(a => { a.href = href; a.target = '_blank'; a.rel = 'noopener'; });
}
function applyFilter() {
  document.querySelectorAll('[data-cat]').forEach(el => el.classList.toggle('out', CAT !== 'all' && el.dataset.cat !== CAT));
  const d = $('#duo'); d.hidden = !d.querySelector('.tile:not(.out)');
}
function setCat(k) {
  CAT = k;
  document.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  applyFilter();
  document.querySelectorAll('#grid .tile:not(.out), #duo .tile:not(.out), #featured .tile:not(.out)').forEach(el => el.classList.add('in'));
}

/* ---------- tagline: words light up one by one (B11) ---------- */
let tagObs;
function bindTagline() {
  if (tagObs) tagObs.disconnect();
  const words = document.querySelectorAll('#tagline .w');
  if (reduce) { words.forEach(w => w.classList.add('on')); return; }
  tagObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); tagObs.unobserve(e.target); } }), { rootMargin: '0px 0px -40% 0px', threshold: 1 });
  words.forEach(w => tagObs.observe(w));
}

/* ---------- language ---------- */
function applyLang() {
  const html = document.documentElement;
  html.lang = L; html.dir = L === 'ar' ? 'rtl' : 'ltr';
  document.title = L === 'ar' ? 'أحمد ناجي | مخرج ومصوّر في الإمارات والسعودية' : 'Ahmed Nagy | Filmmaker in the UAE and Saudi Arabia';
  document.querySelectorAll('[data-ar]').forEach(el => { el.textContent = el.dataset[L]; });
  const b = $('#lang'); b.textContent = L === 'ar' ? 'EN' : 'ع'; b.setAttribute('aria-label', L === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  const href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t(S.waMsg))}`;
  document.querySelectorAll('.wa').forEach(a => { a.href = href; a.target = '_blank'; a.rel = 'noopener'; });
  $('#menuBtn').setAttribute('aria-label', L === 'ar' ? 'القائمة' : 'Menu');
  render();
}
$('#lang').onclick = () => { L = L === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('an_lang', L); } catch (e) {} applyLang(); };

/* ---------- nav: hide on scroll down, current section, mobile sheet ---------- */
const nav = $('.nav'); let lastY = 0, ticking = false;
addEventListener('scroll', () => { if (ticking) return; ticking = true; requestAnimationFrame(() => {
  const y = scrollY; nav.classList.toggle('hide', y > lastY && y > 480 && !sheet.classList.contains('open')); lastY = y; SY = y; ticking = false; }); }, { passive: true });
const links = [...document.querySelectorAll('.navlinks a')];
const secObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
['work', 'ai', 'services', 'faq'].forEach(id => secObs.observe(document.getElementById(id)));
const sheet = $('#sheet'), menuBtn = $('#menuBtn');
function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', open);
  if (open) { sheet.hidden = false; [...sheet.children].forEach((a, i) => a.style.transitionDelay = Math.min(i * 60, 400) + 'ms'); requestAnimationFrame(() => requestAnimationFrame(() => sheet.classList.add('open'))); document.body.style.overflow = 'hidden'; }
  else { sheet.classList.remove('open'); document.body.style.overflow = ''; setTimeout(() => { if (!sheet.classList.contains('open')) sheet.hidden = true; }, 400); }
}
menuBtn.onclick = () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
sheet.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') setMenu(false); });

/* ---------- player + lightbox ---------- */
const dlg = $('#player'), pv = $('#plVideo');
function openPlayer(id) {
  const w = S.work.find(x => x.id === id); if (!w) return;
  $('#plTitle').textContent = t({ ar: w.ar, en: w.en });
  pv.poster = `media/${id}_poster.jpg`; pv.src = `media/${id}.mp4`;
  dlg.showModal(); pv.play().catch(() => {});
}
function closePlayer() { pv.pause(); pv.removeAttribute('src'); pv.load(); if (dlg.open) dlg.close(); }
$('#plClose').onclick = closePlayer;
dlg.addEventListener('cancel', e => { e.preventDefault(); closePlayer(); });
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('plbody')) closePlayer(); });
const lbx = $('#lbx');
function openImg(src) { $('#lbxImg').src = src; lbx.showModal(); }
$('#lbxClose').onclick = () => lbx.close();
lbx.addEventListener('click', e => { if (e.target === lbx || e.target.classList.contains('plbody')) lbx.close(); });

/* ---------- 3D reel in the hero ---------- */
let SY = 0;
const hero = $('.hero'), canvas = $('#stage');
const RING = ['flag', 'illusions', 'qand', 'falcon', 'venice', 'alqara', 'runner', 'grounds', 'uaeday', 'workshop', 'omani', 'horses', 'mica'];
function startGL() {
  if (!window.THREE) throw new Error('no three');
  const mobile = innerWidth < 700;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x000000, 7, 19);
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 100); camera.position.set(0, .4, 10.5);
  const list = mobile ? RING.slice(0, 8) : RING;
  const ring = new THREE.Group(); scene.add(ring); const R = 6.4;
  const videos = [];
  list.forEach((id, i) => {
    const w = S.work.find(x => x.id === id); const wide = !!w.wide;
    const W = wide ? 3.4 : 1.3, H = wide ? 1.91 : 2.31;
    const geo = new THREE.PlaneGeometry(W, H, 18, 1); const pos = geo.attributes.position;
    for (let k = 0; k < pos.count; k++) { const x = pos.getX(k); pos.setZ(k, -x * x * .06); }
    const tex = new THREE.TextureLoader().load(`media/${id}_poster.jpg`); tex.minFilter = THREE.LinearFilter;
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
    const m = new THREE.Mesh(geo, mat);
    const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.crossOrigin = 'anonymous'; v.preload = 'auto'; v.src = `media/${id}_loop.mp4`;
    v.addEventListener('playing', () => { if (mat.map.isVideoTexture) return; const vt = new THREE.VideoTexture(v); vt.minFilter = THREE.LinearFilter; mat.map = vt; mat.needsUpdate = true; }, { once: true });
    v.play().catch(() => {}); videos.push(v);
    const a = i / list.length * Math.PI * 2; m.position.set(Math.sin(a) * R, i % 2 ? -.18 : .22, Math.cos(a) * R);
    m.lookAt(0, m.position.y, 0); m.rotateY(Math.PI);
    ring.add(m);
  });
  const N = 500, arr = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) arr[i] = (Math.random() - .5) * (i % 3 === 1 ? 9 : 22);
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xffffff, size: .022, transparent: true, opacity: .45 })); scene.add(dust);
  let mx = 0, my = 0, px = 0, py = 0;
  if (fine) addEventListener('pointermove', e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; }, { passive: true });
  const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < 700 ? 64 : 42; camera.updateProjectionMatrix(); };
  new ResizeObserver(resize).observe(canvas); resize();
  let visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; videos.forEach(v => visible ? v.play().catch(() => {}) : v.pause()); }).observe(hero);
  const wake = () => videos.forEach(v => v.play().catch(() => {}));
  addEventListener('pointerdown', wake, { once: true }); addEventListener('touchstart', wake, { once: true, passive: true });
  const clock = new THREE.Clock(); let spin = 0;
  (function loop() {
    requestAnimationFrame(loop); if (!visible) return;
    const dt = Math.min(clock.getDelta(), .05);
    mx += (px - mx) * .05; my += (py - my) * .05;
    const sp = Math.min(SY / innerHeight, 1);
    spin += reduce ? 0 : dt * (.08 + sp * .5);
    ring.rotation.y = spin + mx * .7; ring.rotation.x = my * .14;
    dust.rotation.y += reduce ? 0 : dt * .01;
    camera.position.z = 10.5 - sp * 2.4; camera.position.y = .4 + sp * 1.2; camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  })();
}
try { startGL(); } catch (e) {
  hero.classList.add('nogl');
  $('.fallback').innerHTML = RING.slice(0, 4).map(id => `<video src="media/${id}_loop.mp4" poster="media/${id}_poster.jpg" muted loop playsinline autoplay></video>`).join('');
}

applyLang();
})();
