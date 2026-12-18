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
    hero.className = 'bfk-hero';
    hero.innerHTML =
      '<div class="bfk-hero__media">' +
        '<picture><source srcset="/assets/work/hero-main.webp" type="image/webp">' +
        '<img src="/assets/work/hero-main.jpg" alt="Bride and groom portrait by Faisal Khan" width="1440" height="1800" fetchpriority="high" decoding="async"></picture>' +
      '</div>' +
      '<div class="bfk-hero__shade" aria-hidden="true"></div>' +
      '<div class="bfk-hero__inner">' +
        '<div class="bfk-hero__copy">' +
          '<p class="bfk-hero__eyebrow"><span class="bfk-hero__rule" aria-hidden="true"></span>By Faisal Khan <span class="bfk-hero__dot">·</span> Islamabad</p>' +
          '<h1 class="bfk-hero__title"><span class="bfk-hero__script">bfk.</span><span class="bfk-hero__line">Fine-Art Wedding<br>Photography <em>&amp;</em> Cinema</span></h1>' +
          '<p class="bfk-hero__sub">Islamabad <span class="bfk-hero__dot">·</span> Pakistan <span class="bfk-hero__dot">·</span> Destination weddings worldwide</p>' +
          '<div class="bfk-hero__ctas">' +
            '<a class="bfk-hero__cta bfk-hero__cta--primary" href="/inquiry/">Begin Your Inquiry <span aria-hidden="true">→</span></a>' +
            '<a class="bfk-hero__cta bfk-hero__cta--ghost" href="#weddings">View Selected Work</a>' +
          '</div>' +
        '</div>' +
        '<div class="bfk-hero__plates" aria-hidden="true">' +
          '<figure class="bfk-plate bfk-plate--a"><div class="bfk-plate__img"><picture><source srcset="/assets/work/hero-frame-a.webp" type="image/webp"><img src="/assets/work/hero-frame-a.jpg" alt="" width="825" height="1100" decoding="async"></picture></div><figcaption><span>Plate 04</span><span>Editorial</span></figcaption></figure>' +
          '<figure class="bfk-plate bfk-plate--b"><div class="bfk-plate__img"><picture><source srcset="/assets/work/hero-frame-b.webp" type="image/webp"><img src="/assets/work/hero-frame-b.jpg" alt="" width="825" height="1098" decoding="async"></picture></div><figcaption><span>Plate 42</span><span>Portraits</span></figcaption></figure>' +
        '</div>' +
      '</div>' +
      '<div class="bfk-hero__proof">' +
        '<div class="bfk-hero__proof-in">' +
          '<a href="#weddings"><em>01</em> Weddings</a>' +
          '<a href="#weddings"><em>02</em> Editorial Portraits</a>' +
          '<a href="#weddings"><em>03</em> Destination</a>' +
          '<a href="#videos"><em>04</em> Wedding Films</a>' +
          '<a href="/shoot-locations/"><em>05</em> Shoot Locations</a>' +
          '<span class="bfk-hero__proof-ig">Archive <b>' + WORK.length + '</b> selected frames · <a href="https://www.instagram.com/byfaisalkhan/" target="_blank" rel="noopener">@byfaisalkhan</a></span>' +
        '</div>' +
      '</div>';
    home.appendChild(hero);

    if (!reduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      var plates = hero.querySelector('.bfk-hero__plates');
      hero.addEventListener('pointermove', function (e) {
        var dx = (e.clientX / window.innerWidth - 0.5) * -14;
        var dy = (e.clientY / window.innerHeight - 0.5) * -10;
        plates.style.setProperty('--px', dx.toFixed(2) + 'px');
        plates.style.setProperty('--py', dy.toFixed(2) + 'px');
      }, { passive: true });
    }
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

    var cards = WORK.map(function (w, i) {
      var n = w[0];
      return '<figure class="bfk-card" data-cat="' + w[1] + '" data-n="' + n + '" style="--i:' + (i % 8) + '">' +
        '<button type="button" class="bfk-card__btn" aria-label="Open photograph ' + pad(n) + ', ' + CAT_LABEL[w[1]] + '">' +
          '<span class="bfk-card__img" style="aspect-ratio:' + w[2] + ' / ' + w[3] + '">' +
            '<picture><source srcset="' + base(n) + '.webp" type="image/webp">' +
            '<img src="' + base(n) + '.jpg" alt="' + CAT_LABEL[w[1]] + ' photograph by Faisal Khan, frame ' + pad(n) + '" width="' + w[2] + '" height="' + w[3] + '" loading="' + (i < 8 ? 'eager' : 'lazy') + '" decoding="async"></picture>' +
          '</span>' +
          '<span class="bfk-card__cap" aria-hidden="true"><span>' + pad(n) + ' / ' + WORK.length + '</span><span>' + CAT_LABEL[w[1]] + '</span></span>' +
          '<span class="bfk-card__view" aria-hidden="true">View</span>' +
        '</button></figure>';
    }).join('');

    arch.innerHTML =
      '<div class="bfk-archive__wrap">' +
        '<header class="bfk-archive__head">' +
          '<div class="bfk-archive__head-l">' +
            '<p class="bfk-archive__eyebrow"><span class="bfk-hero__rule" aria-hidden="true"></span>Selected Work <span class="bfk-hero__dot">·</span> Atelier Archive</p>' +
            '<h2 class="bfk-archive__title">Weddings, told<br>frame by frame.</h2>' +
          '</div>' +
          '<div class="bfk-archive__head-r">' +
            '<p class="bfk-archive__lede">Candid moments, timeless portraits and the quiet details of each celebration — a selection from the weddings we have photographed across Islamabad, Pakistan and beyond.</p>' +
            '<dl class="bfk-archive__stats">' +
              '<div><dt>' + WORK.length + '</dt><dd>Selected frames</dd></div>' +
              '<div><dt>04</dt><dd>Celebrations</dd></div>' +
              '<div><dt>ISB</dt><dd>&amp; Destination</dd></div>' +
            '</dl>' +
          '</div>' +
        '</header>' +
        '<div class="bfk-archive__bar">' +
          '<div class="bfk-filters" role="group" aria-label="Filter selected work"><span class="bfk-filters__glide" aria-hidden="true"></span>' + pills + '</div>' +
          '<p class="bfk-archive__showing" aria-live="polite">Showing <b>' + WORK.length + '</b> photographs</p>' +
        '</div>' +
        '<div class="bfk-masonry">' + cards + '</div>' +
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
    arch.querySelector('.bfk-masonry').addEventListener('click', function (e) {
      var btn = e.target.closest('.bfk-card__btn');
      if (!btn) return;
      var card = btn.closest('.bfk-card');
      openLightbox(visibleCards(arch).map(function (c) { return c; }), card, btn);
    });
  }

  /* Borderless mixed-size editorial wall (BFK 18 Dec 2026):
     CSS Grid, gap 0, grid-auto-flow dense, varied spans (big featured, tall, wide, small).
     Spans are chosen per *visible* position and tuned per breakpoint so every filter packs with no holes. */
  var SPAN_DESKTOP = {
    all: [[2,3],[1,3],[3,3],[2,4],[2,4],[1,3],[2,3],[3,4],[2,3],[3,4],[1,2],[2,2],[2,3],[1,1],[2,2],[2,3],[2,4],[1,3],[2,4],[2,3],[2,4],[3,4],[3,4],[2,2],[2,4],[1,2],[1,1],[3,3],[2,4],[1,1],[3,3],[1,2],[1,1],[2,4],[1,1],[1,2],[3,4],[1,1],[3,4],[1,2],[2,2],[3,4],[1,1],[2,3],[1,2],[2,4],[1,3],[1,3],[2,4],[3,3],[1,3],[2,2],[1,1]],
    portraits: [[2,3],[3,3],[2,4],[3,3],[2,3],[3,4],[3,3],[1,2],[1,1],[2,3],[3,4],[1,1],[2,2],[2,3],[1,2],[1,3]],
    mehndi: [[2,3],[1,2],[3,3],[1,1],[3,4],[1,1],[2,4],[1,3]],
    barat: [[2,3],[3,4],[2,2],[1,2],[2,4],[3,4],[2,4],[1,1],[3,4],[3,3],[1,1],[2,3],[1,3],[2,3]],
    nikkah: [[2,4],[3,3],[1,2],[2,4],[2,3],[1,1],[3,4],[2,4],[2,3],[1,3],[3,4],[2,2],[3,4],[1,2],[3,3]]
  };
  var SPAN_TABLET = {
    all: [[2,4],[3,3],[3,3],[2,2],[1,1],[2,3],[3,3],[2,3],[1,1],[3,4],[1,2],[2,4],[1,1],[1,3],[2,3],[2,2],[1,1],[2,2],[1,3],[2,3],[3,4],[2,4],[1,2],[2,4],[3,4],[1,2],[1,3],[3,3],[3,3],[1,3],[1,2],[2,4],[2,3],[2,4],[1,2],[2,3],[1,3],[1,2],[2,4],[2,3],[1,1],[1,2],[2,3],[1,2],[3,3],[2,4],[1,2],[2,2],[2,3],[2,4],[1,1],[1,3],[2,3]],
    portraits: [[2,3],[2,2],[3,4],[1,3],[1,1],[3,4],[1,3],[2,4],[2,3],[2,2],[2,4],[3,3],[1,3],[2,3],[1,1],[1,2]],
    mehndi: [[3,4],[3,3],[1,2],[1,3],[2,4],[1,3],[1,1],[2,3]],
    barat: [[3,3],[1,2],[3,4],[2,3],[2,2],[2,3],[1,3],[2,4],[2,3],[1,2],[1,1],[2,3],[1,1],[2,3]],
    nikkah: [[1,2],[3,3],[2,4],[2,2],[2,3],[2,4],[3,3],[2,3],[1,1],[1,3],[3,4],[2,4],[1,3],[2,4],[1,1]]
  };
  var SPAN_MOBILE = {
    all: [[3,4],[1,2],[2,4],[3,4],[3,3],[1,3],[2,3],[2,4],[2,2],[3,4],[1,1],[2,2],[3,3],[1,1],[1,3],[3,4],[1,1],[2,3],[1,3],[2,4],[3,3],[1,1],[1,1],[3,4],[2,2],[3,3],[3,4],[3,4],[3,4],[1,2],[1,3],[2,3],[1,2],[3,3],[2,3],[3,3],[2,2],[2,3],[3,4],[1,2],[1,3],[3,3],[1,1],[3,4],[1,1],[2,3],[1,3],[1,1],[1,3],[3,3],[2,3],[1,1],[1,3]],
    portraits: [[2,3],[1,1],[1,3],[2,4],[2,2],[3,3],[1,1],[3,4],[1,1],[1,2],[2,3],[3,4],[1,1],[3,3],[1,3],[3,3]],
    mehndi: [[2,4],[1,3],[3,4],[1,1],[3,3],[1,2],[2,3],[1,1]],
    barat: [[2,2],[2,3],[3,3],[1,3],[3,3],[1,1],[3,4],[1,2],[2,4],[1,1],[3,4],[3,3],[1,2],[3,4]],
    nikkah: [[2,4],[2,2],[3,4],[1,1],[3,4],[1,3],[1,1],[2,3],[3,4],[3,3],[1,1],[1,2],[3,3],[1,1],[3,4]]
  };
  function layoutMasonry(arch) {
    var m = arch.querySelector('.bfk-masonry');
    if (!m) return;
    var W = m.clientWidth || window.innerWidth;
    var table = W >= 1100 ? SPAN_DESKTOP : W >= 700 ? SPAN_TABLET : SPAN_MOBILE;
    var pressed = arch.querySelector('.bfk-pill[aria-pressed="true"]');
    var cat = pressed ? pressed.getAttribute('data-cat') : 'all';
    var spans = table[cat] || table.all;
    var all = arch.querySelectorAll('.bfk-card');
    Array.prototype.forEach.call(all, function (c) {
      c.style.width = ''; c.style.transform = ''; c.style.gridColumn = ''; c.style.gridRow = '';
    });
    visibleCards(arch).forEach(function (c, i) {
      var sp = spans[i % spans.length];
      c.style.gridColumn = 'span ' + sp[0];
      c.style.gridRow = 'span ' + sp[1];
    });
    m.style.height = '';
    m.classList.add('is-laid');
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

  /* Floating quick-nav pill fades out near the very bottom footer so it never overlaps the footer CTA. */
  var dockTick = false;
  function syncDockHide() {
    dockTick = false;
    var dock = document.querySelector('.bfk-glass-dock');
    if (!dock) return;
    var vh = window.innerHeight;
    var doc = document.documentElement;
    var hide = window.scrollY + vh >= doc.scrollHeight - 140;
    var f = document.querySelector('footer');
    if (f && f.getBoundingClientRect().top < vh - 10) hide = true;
    dock.classList.toggle('bfk-dock-away', hide);
  }
  function queueDock() { if (!dockTick) { dockTick = true; requestAnimationFrame(syncDockHide); } }

  /* ------------------------------------------------------------- MOUNT */
  function mount() {
    var home = document.getElementById('home');
    if (home) buildHero(home);
    var work = document.getElementById('weddings');
    if (work) buildWork(work);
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
