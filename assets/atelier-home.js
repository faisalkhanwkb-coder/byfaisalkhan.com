/* === byfaisalkhan.com — Homepage Atelier Opening + Selected Work Archive (preview) ===
 * Hero: full-bleed verified BFK couple portrait, editorial studio positioning, floating print plates, studio proof bar.
 * Work: 53 visually verified @byfaisalkhan photographs in an editorial masonry archive with gliding filters + #161411 darkroom lightbox.
 * No full-screen blink / splash overlays on taps.
 */
(function () {
  var isHome = location.pathname === '/' || location.pathname === '/index.html';
  if (!isHome) return;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var WORK = [[1,"portraits",900,1125],[2,"mehndi",900,1200],[3,"barat",900,1125],[4,"nikkah",900,1200],[5,"portraits",900,1200],[6,"mehndi",900,1200],[7,"barat",900,1125],[8,"nikkah",900,1200],[9,"portraits",900,1350],[10,"mehndi",900,1125],[11,"barat",900,1200],[12,"nikkah",900,1124],[13,"portraits",900,1200],[14,"mehndi",900,1123],[15,"barat",900,1124],[16,"nikkah",900,1200],[17,"portraits",900,1200],[18,"mehndi",900,1124],[19,"barat",900,1199],[20,"nikkah",900,1126],[21,"portraits",900,1200],[22,"mehndi",900,1125],[23,"barat",900,1200],[24,"nikkah",900,1125],[25,"portraits",900,1200],[26,"mehndi",900,1124],[27,"barat",900,1124],[28,"nikkah",900,1125],[29,"portraits",900,1125],[30,"mehndi",900,1200],[31,"barat",900,1124],[32,"nikkah",900,1198],[33,"portraits",900,1125],[34,"barat",900,1125],[35,"nikkah",900,1198],[36,"portraits",900,1124],[37,"barat",900,1200],[38,"nikkah",900,1200],[39,"portraits",900,1125],[40,"barat",900,1200],[41,"nikkah",900,1198],[42,"portraits",900,1198],[43,"barat",900,1200],[44,"nikkah",900,1200],[45,"portraits",900,1200],[46,"barat",900,1200],[47,"nikkah",900,1200],[48,"portraits",900,1199],[49,"barat",900,1200],[50,"nikkah",900,1199],[51,"portraits",900,1200],[52,"nikkah",900,1200],[53,"portraits",900,1200]];
  var CATS = [
    { key: 'all', label: 'All Work' },
    { key: 'portraits', label: 'Portraits' },
    { key: 'mehndi', label: 'Mehndi' },
    { key: 'barat', label: 'Barat' },
    { key: 'nikkah', label: 'Nikkah' }
  ];
  var CAT_LABEL = { portraits: 'Portrait', mehndi: 'Mehndi', barat: 'Barat', nikkah: 'Nikkah' };
  function pad(n) { return String(n).padStart(2, '0'); }
  function base(n) { return '/assets/work/w-' + pad(n); }

  /* ---------------------------------------------------------------- HERO */
  function buildHero(home) {
    if (home.querySelector('.bfk-hero')) return;
    home.classList.add('bfk-hero-upgraded');
    var hero = document.createElement('div');
    hero.className = 'bfk-hero bfk-hero--v2';
    hero.innerHTML =
      '<div class="bfk-hero__media">' +
        '<picture><source srcset="/assets/work/w-40-full.webp" type="image/webp">' +
        '<img src="/assets/work/w-40-full.jpg" alt="Bride and groom portrait by Faisal Khan" width="900" height="1200" fetchpriority="high" decoding="async"></picture>' +
      '</div>' +
      '<div class="bfk-hero__shade" aria-hidden="true"></div>' +
      '<div class="bfk-hero__center">' +
        '<p class="bfk-hero__kicker">Fine-Art Wedding Photography <span aria-hidden="true">&amp;</span> Cinema</p>' +
        '<h1 class="bfk-hero__wordmark"><span>By Faisal Khan</span></h1>' +
        '<p class="bfk-hero__place">Islamabad <i aria-hidden="true"></i> Pakistan <i aria-hidden="true"></i> Worldwide</p>' +
      '</div>' +
      '<div class="bfk-hero__lower">' +
        '<a class="bfk-hero__act" href="#weddings">View Work</a>' +
        '<a class="bfk-hero__scroll" href="#weddings" aria-label="Scroll to selected work"><span aria-hidden="true"></span></a>' +
        '<a class="bfk-hero__act" href="/inquiry/">Inquire</a>' +
      '</div>';
    home.appendChild(hero);
  }

  /* ---------------------------------------------------------------- WORK */
  var lb = null, lbList = [], lbIdx = 0, lastFocus = null;

  function buildWork(sec) {
    if (sec.querySelector('.bfk-archive')) return;
    sec.classList.add('bfk-archive-host');
    var counts = { all: WORK.length };
    WORK.forEach(function (w) { counts[w[1]] = (counts[w[1]] || 0) + 1; });

    var arch = document.createElement('div');
    arch.className = 'bfk-archive';
    var pills = CATS.map(function (c, i) {
      return '<button type="button" class="bfk-pill" data-cat="' + c.key + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' +
        c.label + ' <sup>' + pad(counts[c.key] || 0) + '</sup></button>';
    }).join('');

    var EXPAND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>';
    var cards = WORK.map(function (w, i) {
      var n = w[0];
      return '<figure class="bfk-card bfk-tile" data-cat="' + w[1] + '" data-n="' + n + '" style="--i:' + (i % 8) + '">' +
        '<button type="button" class="bfk-card__btn" aria-label="Open photograph ' + pad(n) + ', ' + CAT_LABEL[w[1]] + '">' +
          '<span class="bfk-card__img">' +
            '<picture><source srcset="' + base(n) + '.webp" type="image/webp">' +
            '<img src="' + base(n) + '.jpg" alt="' + CAT_LABEL[w[1]] + ' photograph by Faisal Khan, frame ' + pad(n) + '" width="' + w[2] + '" height="' + w[3] + '" loading="' + (i < 12 ? 'eager' : 'lazy') + '" decoding="async"></picture>' +
          '</span>' +
          '<span class="bfk-tile__ov" aria-hidden="true">' +
            '<span class="bfk-tile__top"><span>' + CAT_LABEL[w[1]] + '</span><span>' + pad(n) + ' / ' + WORK.length + '</span></span>' +
            '<span class="bfk-tile__icon">' + EXPAND + '</span>' +
          '</span>' +
        '</button></figure>';
    }).join('');

    arch.innerHTML =
      '<div class="bfk-archive__wrap bfk-archive__wrap--head">' +
        '<header class="bfk-archive__head bfk-archive__head--v2">' +
          '<p class="bfk-archive__eyebrow"><span class="bfk-hero__rule" aria-hidden="true"></span>Selected Work <span class="bfk-hero__dot">·</span> ' + WORK.length + ' Frames</p>' +
          '<h2 class="bfk-archive__title">Weddings, told frame by frame.</h2>' +
        '</header>' +
        '<div class="bfk-archive__bar">' +
          '<div class="bfk-filters" role="group" aria-label="Filter selected work"><span class="bfk-filters__glide" aria-hidden="true"></span>' + pills + '</div>' +
          '<p class="bfk-archive__showing" aria-live="polite">Showing <b>' + WORK.length + '</b> photographs</p>' +
        '</div>' +
      '</div>' +
      '<div class="bfk-wall bfk-masonry">' + cards + '</div>' +
      '<div class="bfk-archive__wrap">' +
        '<footer class="bfk-archive__foot">' +
          '<div class="bfk-archive__foot-l"><span class="bfk-archive__foot-k">More from the studio</span><span class="bfk-archive__foot-t">New weddings are shared every week on Instagram.</span></div>' +
          '<a class="bfk-archive__ig" href="https://www.instagram.com/byfaisalkhan/" target="_blank" rel="noopener"><span class="bfk-archive__ig-at">@byfaisalkhan</span><span aria-hidden="true">↗</span></a>' +
          '<a class="bfk-archive__cta" href="/inquiry/">Begin Your Inquiry <span aria-hidden="true">→</span></a>' +
        '</footer>' +
      '</div>';
    sec.appendChild(arch);

    bindFilters(arch);
    layoutMasonry(arch);
    var rt = null;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { layoutMasonry(arch); }, 120); }, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layoutMasonry(arch); });
    var wall = arch.querySelector('.bfk-masonry');
    wall.addEventListener('pointerdown', function (e) {
      var t = e.target.closest('.bfk-tile'); if (t) t.classList.add('is-pressed');
    }, { passive: true });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      wall.addEventListener(ev, function () { wall.querySelectorAll('.is-pressed').forEach(function (t) { t.classList.remove('is-pressed'); }); }, { passive: true });
    });
    wall.addEventListener('click', function (e) {
      var btn = e.target.closest('.bfk-card__btn');
      if (!btn) return;
      var card = btn.closest('.bfk-card');
      openLightbox(visibleCards(arch).map(function (c) { return c; }), card, btn);
    });
  }

  /* v2: edge-to-edge CSS grid wall (no JS positioning). */
  function layoutMasonry(arch) {
    var m = arch.querySelector('.bfk-masonry');
    if (m) m.classList.add('is-laid');
  }

  function visibleCards(arch) {
    return Array.prototype.filter.call(arch.querySelectorAll('.bfk-card'), function (c) { return !c.classList.contains('is-hidden'); });
  }

  function moveGlide(filters) {
    var glide = filters.querySelector('.bfk-filters__glide');
    var active = filters.querySelector('.bfk-pill[aria-pressed="true"]');
    if (!glide || !active) return;
    glide.style.width = active.offsetWidth + 'px';
    glide.style.transform = 'translate3d(' + active.offsetLeft + 'px,0,0)';
  }

  function bindFilters(arch) {
    var filters = arch.querySelector('.bfk-filters');
    requestAnimationFrame(function () { moveGlide(filters); filters.classList.add('is-ready'); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { moveGlide(filters); });
    window.addEventListener('resize', function () { moveGlide(filters); }, { passive: true });
    filters.addEventListener('click', function (e) {
      var pill = e.target.closest('.bfk-pill');
      if (!pill || pill.getAttribute('aria-pressed') === 'true') return;
      filters.querySelectorAll('.bfk-pill').forEach(function (p) { p.setAttribute('aria-pressed', String(p === pill)); });
      moveGlide(filters);
      var cat = pill.getAttribute('data-cat');
      var shown = 0;
      arch.querySelectorAll('.bfk-card').forEach(function (c) {
        var show = cat === 'all' || c.getAttribute('data-cat') === cat;
        c.classList.toggle('is-hidden', !show);
        if (show) { shown++; c.classList.remove('is-enter'); void c.offsetWidth; if (!reduced) c.classList.add('is-enter'); }
      });
      layoutMasonry(arch);
      var s = arch.querySelector('.bfk-archive__showing');
      s.innerHTML = 'Showing <b>' + shown + '</b> ' + (cat === 'all' ? '' : pill.firstChild.textContent.trim().toLowerCase() + ' ') + 'photographs';
    });
  }

  /* ---------------------------------------------------------- LIGHTBOX */
  function ensureLightbox() {
    if (lb) return lb;
    lb = document.createElement('div');
    lb.className = 'bfk-darkroom';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Photograph viewer');
    lb.hidden = true;
    lb.innerHTML =
      '<div class="bfk-darkroom__top"><span class="bfk-darkroom__brand">bfk. <i>Atelier Archive</i></span>' +
        '<span class="bfk-darkroom__count"></span>' +
        '<button type="button" class="bfk-darkroom__close" aria-label="Close viewer">Close <span aria-hidden="true">×</span></button></div>' +
      '<button type="button" class="bfk-darkroom__nav bfk-darkroom__nav--prev" aria-label="Previous photograph">‹</button>' +
      '<figure class="bfk-darkroom__stage"><div class="bfk-darkroom__mat"><picture><source class="bfk-darkroom__src" type="image/webp"><img class="bfk-darkroom__img" alt=""></picture></div>' +
        '<figcaption class="bfk-darkroom__cap"></figcaption></figure>' +
      '<button type="button" class="bfk-darkroom__nav bfk-darkroom__nav--next" aria-label="Next photograph">›</button>';
    document.body.appendChild(lb);
    lb.addEventListener('click', function (e) {
      if (e.target.closest('.bfk-darkroom__close')) return closeLightbox();
      if (e.target.closest('.bfk-darkroom__nav--prev')) return step(-1);
      if (e.target.closest('.bfk-darkroom__nav--next')) return step(1);
      if (!e.target.closest('.bfk-darkroom__mat') && !e.target.closest('.bfk-darkroom__top')) closeLightbox();
    });
    var tx = null;
    lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx; tx = null;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    }, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
    return lb;
  }

  function render() {
    var card = lbList[lbIdx];
    var n = +card.getAttribute('data-n');
    var cat = card.getAttribute('data-cat');
    var img = lb.querySelector('.bfk-darkroom__img');
    var src = lb.querySelector('.bfk-darkroom__src');
    var thumb = card.querySelector('img');
    img.src = thumb.currentSrc || thumb.src;
    src.srcset = base(n) + '-full.webp';
    var full = new Image();
    full.onload = function () { if (lbList[lbIdx] === card) img.src = full.src; };
    full.src = base(n) + '-full.webp';
    img.alt = CAT_LABEL[cat] + ' photograph by Faisal Khan, frame ' + pad(n);
    lb.querySelector('.bfk-darkroom__count').textContent = pad(lbIdx + 1) + ' / ' + pad(lbList.length);
    lb.querySelector('.bfk-darkroom__cap').innerHTML = '<span>Plate ' + pad(n) + '</span><span>' + CAT_LABEL[cat] + '</span><span>By Faisal Khan</span>';
    var mat = lb.querySelector('.bfk-darkroom__mat');
    mat.classList.remove('is-swap'); void mat.offsetWidth; if (!reduced) mat.classList.add('is-swap');
    [1, -1].forEach(function (d) { var p = new Image(); var c = lbList[(lbIdx + d + lbList.length) % lbList.length]; if (c) p.src = base(+c.getAttribute('data-n')) + '-full.webp'; });
  }
  function step(d) { lbIdx = (lbIdx + d + lbList.length) % lbList.length; render(); }

  function openLightbox(list, card, btn) {
    ensureLightbox();
    lbList = list; lbIdx = Math.max(0, list.indexOf(card));
    lastFocus = btn || document.activeElement;
    render();
    lb.hidden = false;
    document.documentElement.classList.add('bfk-darkroom-open');
    requestAnimationFrame(function () { lb.classList.add('is-open'); });
    lb.querySelector('.bfk-darkroom__close').focus({ preventScroll: true });
  }
  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.classList.remove('is-open');
    document.documentElement.classList.remove('bfk-darkroom-open');
    setTimeout(function () { lb.hidden = true; }, reduced ? 0 : 320);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  /* ------------------------------------- ALL VIDEOS BANNER / QUOTE / FOOTER */
  var PLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><circle cx="12" cy="12" r="10.4"/><path d="M10 8.4v7.2l5.8-3.6z" fill="currentColor" stroke="none"/></svg>';
  var IG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none"/></svg>';
  var WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.3-2.9c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z"/></svg>';

  function buildVideosBanner() {
    var v = document.getElementById('videos');
    if (!v || v.querySelector('.bfk-allvids')) return;
    v.classList.add('bfk-videos-host');
    var bn = document.createElement('div');
    bn.className = 'bfk-allvids';
    bn.setAttribute('role', 'button');
    bn.tabIndex = 0;
    bn.setAttribute('aria-label', 'All Videos — wedding films and reels');
    bn.innerHTML =
      '<span class="bfk-allvids__media" aria-hidden="true"><picture><source srcset="/assets/work/w-24-full.webp" type="image/webp"><img src="/assets/work/w-24-full.jpg" alt="" loading="lazy" decoding="async"></picture></span>' +
      '<span class="bfk-allvids__shade" aria-hidden="true"></span>' +
      '<span class="bfk-allvids__in"><span class="bfk-allvids__title">All Videos</span><span class="bfk-allvids__play">' + PLAY + '</span><span class="bfk-allvids__sub">Wedding Films &amp; Reels</span></span>';
    v.insertBefore(bn, v.firstChild);
    bn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bn.click(); } });
    bn.addEventListener('click', function (e) {
      var grid = bn.nextElementSibling || v;
      var y = grid.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  function siteFooter() {
    var fs = document.querySelectorAll('footer');
    for (var i = fs.length - 1; i >= 0; i--) if (!fs[i].closest('.bfk-archive') && !fs[i].closest('.bfk-quote')) return fs[i];
    return null;
  }

  function buildQuote() {
    var foot = siteFooter();
    if (!foot || document.querySelector('.bfk-quote')) return;
    var q = document.createElement('section');
    q.className = 'bfk-quote';
    q.setAttribute('aria-label', 'Studio words');
    q.innerHTML =
      '<div class="bfk-quote__media" aria-hidden="true"><picture><source srcset="/assets/work/w-05-full.webp" type="image/webp"><img src="/assets/work/w-05-full.jpg" alt="" loading="lazy" decoding="async"></picture></div>' +
      '<div class="bfk-quote__shade" aria-hidden="true"></div>' +
      '<blockquote class="bfk-quote__text"><p>&ldquo;Timeless frames of today,<br class="bfk-quote__br"> crafted to be felt for generations.&rdquo;</p><footer>By Faisal Khan</footer></blockquote>';
    foot.parentNode.insertBefore(q, foot);
  }

  function buildFooter() {
    var f = siteFooter();
    if (!f || f.classList.contains('bfk-foot')) return;
    f.classList.add('bfk-foot');
    f.innerHTML =
      '<div class="bfk-foot__in">' +
        '<p class="bfk-foot__copy">&copy; 2026 <span aria-hidden="true">|</span> By Faisal Khan</p>' +
        '<nav class="bfk-foot__links" aria-label="Footer">' +
          '<a href="https://www.instagram.com/byfaisalkhan/" target="_blank" rel="noopener">Instagram</a>' +
          '<a href="https://wa.me/923308918913" target="_blank" rel="noopener">WhatsApp</a>' +
          '<a href="#contact">Contact</a>' +
          '<a href="/inquiry/">Inquire</a>' +
        '</nav>' +
      '</div>';
  }

  function mobileSocials() {
    var nav = document.querySelector('header nav');
    if (!nav || nav.querySelector('.bfk-nav-social')) return;
    var burger = nav.querySelector('button[aria-label="Toggle navigation menu"]');
    if (!burger) return;
    var box = document.createElement('div');
    box.className = 'bfk-nav-social';
    box.innerHTML =
      '<a href="https://www.instagram.com/byfaisalkhan/" target="_blank" rel="noopener" aria-label="Instagram">' + IG + '</a>' +
      '<a href="https://wa.me/923308918913" target="_blank" rel="noopener" aria-label="WhatsApp">' + WA + '</a>';
    burger.parentNode.insertBefore(box, burger);
  }

  /* Floating quick-nav pill fades out before the quote / footer so it never overlaps them. */
  var dockTick = false;
  function syncDockHide() {
    dockTick = false;
    var dock = document.querySelector('.bfk-glass-dock');
    if (!dock) return;
    var vh = window.innerHeight;
    var hide = false;
    ['.bfk-quote', '.bfk-foot'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el && el.getBoundingClientRect().top < vh - 10) hide = true;
    });
    var c = document.getElementById('contact');
    if (c) { var r = c.getBoundingClientRect(); if (r.bottom < vh + 120 && r.bottom > 0) hide = true; }
    dock.classList.toggle('bfk-dock-away', hide);
  }
  function queueDock() { if (!dockTick) { dockTick = true; requestAnimationFrame(syncDockHide); } }

  /* ------------------------------------------------------------- MOUNT */
  function mount() {
    var home = document.getElementById('home');
    if (home) buildHero(home);
    var work = document.getElementById('weddings');
    if (work) buildWork(work);
    buildVideosBanner();
    buildQuote();
    buildFooter();
    mobileSocials();
    queueDock();
  }
  function start() {
    mount();
    var root = document.getElementById('root') || document.body;
    if ('MutationObserver' in window) {
      var t = null;
      new MutationObserver(function () { clearTimeout(t); t = setTimeout(mount, 60); }).observe(root, { childList: true, subtree: true });
    }
  }
  window.addEventListener('scroll', queueDock, { passive: true });
  window.addEventListener('resize', queueDock, { passive: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
