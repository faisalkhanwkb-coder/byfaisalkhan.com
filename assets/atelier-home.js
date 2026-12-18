/* === byfaisalkhan.com — Homepage Atelier & iOS 27 Liquid Glass Controller ===
 * 1. Opening cinematic curtain animation (BFK. -> hero reveal)
 * 2. Full-bleed Hero (byfaisalkhan, BFK., zero yellow, zero stats blurb, Inquire -> /inquire/)
 * 3. Selected Work wall (all 53 @byfaisalkhan photos, exact alternating wide+tall framing, tuned object-position)
 * 4. Borderless full-bleed Videos / Cinema section (4 real BFK wedding reels, autoplay in view, audio toggle, fullscreen player)
 * 5. Client & Google Reviews section (local search wiring + direct Google Review CTA)
 */
(function () {
  var isHome = location.pathname === '/' || location.pathname === '/index.html';
  if (!isHome) return;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------ 0. OPENING ANIMATION */
  function runOpeningCurtain() {
    if (reduced) return;
    var forceIntro = location.search.indexOf('intro=1') !== -1;
    try {
      if (!forceIntro && sessionStorage.getItem('bfk_intro_seen') === '1') return;
      sessionStorage.setItem('bfk_intro_seen', '1');
    } catch (_e) {}
    if (document.querySelector('.bfk-intro')) return;

    var intro = document.createElement('div');
    intro.className = 'bfk-intro';
    intro.setAttribute('aria-hidden', 'true');
    intro.innerHTML =
      '<div class="bfk-intro__inner">' +
        '<div class="bfk-intro__mark">BFK.</div>' +
        '<div class="bfk-intro__rule"></div>' +
        '<div class="bfk-intro__sub">byfaisalkhan</div>' +
      '</div>';
    document.body.appendChild(intro);

    setTimeout(function () {
      intro.classList.add('is-parting');
      setTimeout(function () {
        if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
      }, 720);
    }, 1050);
  }

  /* --------------------------------------------------- 1. WORK DATA (53) */
  var WORK = [
    [1,"portraits",900,1125],[2,"mehndi",900,1200],[3,"barat",900,1125],[4,"nikkah",900,1200],
    [5,"portraits",900,1200],[6,"mehndi",900,1200],[7,"barat",900,1125],[8,"nikkah",900,1200],
    [9,"portraits",900,1350],[10,"mehndi",900,1125],[11,"barat",900,1200],[12,"nikkah",900,1124],
    [13,"portraits",900,1200],[14,"mehndi",900,1123],[15,"barat",900,1124],[16,"nikkah",900,1200],
    [17,"portraits",900,1200],[18,"mehndi",900,1124],[19,"barat",900,1199],[20,"nikkah",900,1126],
    [21,"portraits",900,1200],[22,"mehndi",900,1125],[23,"barat",900,1200],[24,"nikkah",900,1125],
    [25,"portraits",900,1200],[26,"mehndi",900,1124],[27,"barat",900,1124],[28,"nikkah",900,1125],
    [29,"portraits",900,1125],[30,"mehndi",900,1200],[31,"barat",900,1124],[32,"nikkah",900,1198],
    [33,"portraits",900,1125],[34,"barat",900,1125],[35,"nikkah",900,1198],[36,"portraits",900,1124],
    [37,"barat",900,1200],[38,"nikkah",900,1200],[39,"portraits",900,1125],[40,"barat",900,1200],
    [41,"nikkah",900,1198],[42,"portraits",900,1198],[43,"barat",900,1200],[44,"nikkah",900,1200],
    [45,"portraits",900,1200],[46,"barat",900,1200],[47,"nikkah",900,1200],[48,"portraits",900,1199],
    [49,"barat",900,1200],[50,"nikkah",900,1199],[51,"portraits",900,1200],[52,"nikkah",900,1200],
    [53,"portraits",900,1200]
  ];
  /* Exact tuned horizontal framing (21 frames) so zero faces are ever cropped */
  var LAND = {
    2:  [1.38, '50% 22%'],
    4:  [1.40, '50% 18%'],
    5:  [1.38, '50% 22%'],
    8:  [1.40, '50% 12%'],
    10: [1.38, '50% 16%'],
    14: [1.38, '50% 12%'],
    21: [1.38, '50% 16%'],
    24: [1.40, '50% 12%'],
    26: [1.38, '50% 12%'],
    27: [1.38, '50% 10%'],
    33: [1.38, '50% 20%'],
    34: [1.40, '50% 72%'],
    35: [1.40, '50% 22%'],
    38: [1.38, '50% 10%'],
    40: [1.38, '50% 16%'],
    41: [1.38, '50% 16%'],
    44: [1.38, '50% 0%'],
    45: [1.38, '50% 10%'],
    46: [1.38, '50% 12%'],
    47: [1.40, '50% 26%'],
    49: [1.38, '50% 50%']
  };
  /* ---------------------------------------------------------------- FRAMING
   * Per-photo / hero / about framing produced by the private /studio-frame/ tool.
   * work entries: { frame: 'wide' | 'tall', pos: 'X% Y%', zoom: 1..2 }.
   * Empty work = exactly the live defaults below (LAND + tall 50% 25%). */
  var FRAMING = {
    hero: {
      desktop: { pos: '0% 66.9%', zoom: 1.17 },
      mobile:  { pos: '38.4% 100%', zoom: 1.48 }
    },
    about: { pos: '50% 20%', zoom: 1 },
    work: {
      '10': { frame: 'wide', pos: '50% 62.9%', zoom: 1 },
      '11': { frame: 'tall', pos: '60.1% 80.6%', zoom: 1.29 },
      '12': { frame: 'tall', pos: '28.9% 25%', zoom: 1 },
      '14': { frame: 'wide', pos: '50% 51.9%', zoom: 1 },
      '15': { frame: 'tall', pos: '100% 25%', zoom: 1 },
      '16': { frame: 'tall', pos: '19.5% 100%', zoom: 1.16 },
      '17': { frame: 'wide', pos: '68.6% 84.5%', zoom: 1.41 },
      '18': { frame: 'tall', pos: '100% 25%', zoom: 1 },
      '20': { frame: 'tall', pos: '100% 25%', zoom: 1 },
      '21': { frame: 'wide', pos: '50% 68.2%', zoom: 1 },
      '22': { frame: 'tall', pos: '0% 100%', zoom: 1.05 },
      '24': { frame: 'wide', pos: '50% 61.4%', zoom: 1 },
      '25': { frame: 'tall', pos: '22.3% 71.2%', zoom: 1.25 },
      '26': { frame: 'wide', pos: '50% 40.6%', zoom: 1 },
      '27': { frame: 'wide', pos: '50% 46.8%', zoom: 1 },
      '28': { frame: 'tall', pos: '0% 25%', zoom: 1 },
      '29': { frame: 'tall', pos: '100% 25%', zoom: 1 },
      '31': { frame: 'tall', pos: '100% 25%', zoom: 1 },
      '33': { frame: 'wide', pos: '50% 80.2%', zoom: 1 },
      '34': { frame: 'wide', pos: '50% 100%', zoom: 1 },
      '35': { frame: 'wide', pos: '50% 73.4%', zoom: 1 },
      '36': { frame: 'tall', pos: '0% 25%', zoom: 1 },
      '38': { frame: 'wide', pos: '50% 44.5%', zoom: 1 },
      '39': { frame: 'tall', pos: '0% 25%', zoom: 1 },
      '40': { frame: 'wide', pos: '50% 55.6%', zoom: 1 },
      '41': { frame: 'wide', pos: '50% 34%', zoom: 1 },
      '44': { frame: 'wide', pos: '50% 40.6%', zoom: 1 },
      '45': { frame: 'tall', pos: '50% 33.7%', zoom: 1 },
      '46': { frame: 'wide', pos: '50% 59.3%', zoom: 1 },
      '47': { frame: 'tall', pos: '50% 50.9%', zoom: 1 },
      '48': { frame: 'wide', pos: '50% 25%', zoom: 1 },
      '49': { frame: 'wide', pos: '50% 77.4%', zoom: 1 },
      '50': { frame: 'wide', pos: '49.8% 54%', zoom: 1.53 },
      '01': { frame: 'tall', pos: '19.4% 100%', zoom: 1.06 },
      '02': { frame: 'wide', pos: '50% 65.4%', zoom: 1 },
      '03': { frame: 'tall', pos: '27.9% 25%', zoom: 1 },
      '04': { frame: 'wide', pos: '50% 64.8%', zoom: 1 },
      '05': { frame: 'wide', pos: '50% 42.7%', zoom: 1 },
      '07': { frame: 'tall', pos: '1% 25%', zoom: 1 },
      '08': { frame: 'wide', pos: '50% 57.2%', zoom: 1 },
      '09': { frame: 'tall', pos: '50% 100%', zoom: 1 }
    }
  };
  function pad2(n) { return String(n).padStart(2, '0'); }
  function frameOf(n) { return FRAMING.work[n] || FRAMING.work[pad2(n)] || null; }
  function posParts(s) { var m = String(s || '').match(/([\d.]+)%\s+([\d.]+)%/); return m ? [m[1] + '%', m[2] + '%'] : null; }

  function isLand(card) {
    var f = frameOf(+card.getAttribute('data-n'));
    if (f && f.frame) return f.frame === 'wide';
    return !!LAND[+card.getAttribute('data-n')];
  }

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
        '<picture><source srcset="/assets/work/hero-main.webp?v=2" type="image/webp">' +
        '<img src="/assets/work/hero-main.jpg?v=2" alt="Bride and groom portrait by byfaisalkhan" width="1440" height="1800" fetchpriority="high" decoding="async"></picture>' +
      '</div>' +
      '<div class="bfk-hero__shade" aria-hidden="true"></div>' +
      '<div class="bfk-hero__inner">' +
        '<div class="bfk-hero__copy">' +
          '<p class="bfk-hero__eyebrow"><span class="bfk-hero__rule" aria-hidden="true"></span><span class="bfk-brand-inline">byfaisalkhan</span> <span class="bfk-hero__dot">·</span> Islamabad</p>' +
          '<h1 class="bfk-hero__title"><span class="bfk-hero__wordmark">BFK.</span><span class="bfk-hero__line">Fine-Art Wedding<br>Photography <em>&amp;</em> Cinema</span></h1>' +
          '<p class="bfk-hero__sub">Islamabad <span class="bfk-hero__dot">·</span> Rawalpindi <span class="bfk-hero__dot">·</span> Lahore <span class="bfk-hero__dot">·</span> Worldwide</p>' +
          '<div class="bfk-hero__ctas">' +
            '<a class="bfk-hero__cta bfk-hero__cta--primary" href="/inquire/">Inquire <span aria-hidden="true">→</span></a>' +
            '<a class="bfk-hero__cta bfk-hero__cta--glass" href="/packages/">Packages</a>' +
            '<a class="bfk-hero__cta bfk-hero__cta--glass" href="/moodboard/">Mood Board</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="bfk-hero__rail">' +
        '<div class="bfk-hero__rail-in">' +
          '<a href="#weddings"><em>01</em> Work</a>' +
          '<a href="#videos"><em>02</em> Cinema</a>' +
          '<a href="/packages/"><em>03</em> Packages</a>' +
          '<a href="/moodboard/"><em>04</em> Mood Board</a>' +
          '<a href="/shoot-locations/"><em>05</em> Shoot Locations</a>' +
          '<a class="bfk-hero__rail-ig" href="https://www.instagram.com/byfaisalkhan/" target="_blank" rel="noopener">@byfaisalkhan ↗</a>' +
        '</div>' +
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

    var cards = WORK.map(function (w, i) {
      var n = w[0];
      return '<figure class="bfk-card" data-cat="' + w[1] + '" data-n="' + n + '" data-w="' + w[2] + '" data-h="' + w[3] + '">' +
        '<button type="button" class="bfk-card__btn" aria-label="Open photograph ' + pad(n) + ', ' + CAT_LABEL[w[1]] + '">' +
          '<span class="bfk-card__img" style="aspect-ratio:' + w[2] + ' / ' + w[3] + '">' +
            '<picture><source srcset="' + base(n) + '.webp" type="image/webp">' +
            '<img src="' + base(n) + '.jpg" alt="' + CAT_LABEL[w[1]] + ' photograph by byfaisalkhan, frame ' + pad(n) + '" width="' + w[2] + '" height="' + w[3] + '" loading="' + (i < 8 ? 'eager' : 'lazy') + '" decoding="async"></picture>' +
          '</span>' +
          '<span class="bfk-card__cap" aria-hidden="true"><span>' + pad(n) + '</span><span>' + CAT_LABEL[w[1]] + '</span></span>' +
        '</button></figure>';
    }).join('');

    arch.innerHTML =
      '<div class="bfk-archive__wrap">' +
        '<header class="bfk-archive__head">' +
          '<div>' +
            '<p class="bfk-archive__eyebrow"><span class="bfk-hero__rule" aria-hidden="true"></span>Selected Work <span class="bfk-hero__dot">·</span> byfaisalkhan</p>' +
            '<h2 class="bfk-archive__title">Weddings, told<br>frame by frame.</h2>' +
          '</div>' +
          '<div>' +
            '<p class="bfk-archive__lede">Candid moments, editorial portraits and the quiet details of each celebration — photographed across Islamabad, Rawalpindi, Lahore and destination weddings worldwide.</p>' +
          '</div>' +
        '</header>' +
        '<div class="bfk-archive__bar">' +
          '<div class="bfk-filters" role="group" aria-label="Filter selected work"><span class="bfk-filters__glide" aria-hidden="true"></span>' + pills + '</div>' +
          '<div class="bfk-archive__bar-actions">' +
            '<a class="bfk-archive__moodlink" href="/moodboard/">Build Mood Board →</a>' +
          '</div>' +
        '</div>' +
        '<div class="bfk-masonry">' + cards + '</div>' +
        '<footer class="bfk-archive__foot">' +
          '<div class="bfk-archive__foot-l"><span class="bfk-archive__foot-k">More from byfaisalkhan</span><span class="bfk-archive__foot-t">Save your favourite frames into a shareable mood board.</span></div>' +
          '<div class="bfk-archive__foot-r">' +
            '<a class="bfk-archive__ig" href="/moodboard/">Open Mood Board →</a>' +
            '<a class="bfk-archive__ig" href="https://www.instagram.com/byfaisalkhan/" target="_blank" rel="noopener">@byfaisalkhan ↗</a>' +
            '<a class="bfk-archive__cta" href="/inquire/">Inquire →</a>' +
          '</div>' +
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
      openLightbox(visibleCards(arch), card, btn);
    });
  }

  function aspectOf(card) {
    var n0 = +card.getAttribute('data-n');
    var L = LAND[n0];
    if (!isLand(card)) {
      var w0 = +card.getAttribute('data-w') || 900;
      var h0 = +card.getAttribute('data-h') || 1200;
      return w0 / h0;
    }
    if (L) return L[0];
    if (!LAND[n0] && frameOf(n0)) return 1.38;
    var w = +card.getAttribute('data-w') || 900;
    var h = +card.getAttribute('data-h') || 1200;
    return w / h;
  }

  function rowPattern(n, W) {
    var counts = [];
    if (n <= 0) return counts;
    if (W < 640) {
      if (n === 1) return [1];
      for (var i = 0; i < n; i += 2) counts.push(2);
      if (n % 2 === 1) { counts.pop(); counts.pop(); counts.push(3); }
      return counts;
    }
    if (W < 1024) {
      var per = n <= 4 ? 2 : 3;
      while (n > 0) {
        if (n === per + 1 && per === 3) { counts.push(2); counts.push(2); n = 0; break; }
        if (n <= per) { counts.push(n); n = 0; break; }
        counts.push(per); n -= per;
      }
      if (counts.length > 1 && counts[counts.length - 1] === 1) {
        var last = counts.pop(), prev = counts.pop();
        counts.push(2); counts.push(prev + last - 2);
      }
      return counts;
    }
    if (n <= 4) return [n];
    if (n === 5) return [3, 2];
    var rows = Math.ceil(n / 4);
    var fours = n - 3 * rows, threes = rows - fours;
    var arr = [], acc = 0;
    for (var j = 0; j < rows; j++) {
      acc += threes;
      if (threes > 0 && acc >= rows && arr[arr.length - 1] !== 3) { arr.push(3); acc -= rows; }
      else arr.push(4);
    }
    while (arr.filter(function (x) { return x === 3; }).length < threes) {
      var k = arr.lastIndexOf(4); if (k < 0) break; arr[k] = 3;
    }
    return arr;
  }

  function composeRows(vis, counts, W) {
    var wide = [], tall = [];
    vis.forEach(function (c) { (isLand(c) ? wide : tall).push(c); });
    var rows = [];
    if (W < 640) {
      var flip = false;
      counts.forEach(function (cnt) {
        var r = [];
        if (cnt === 2 && wide.length && tall.length) {
          r = flip ? [tall.shift(), wide.shift()] : [wide.shift(), tall.shift()];
          flip = !flip;
        } else {
          for (var i = 0; i < cnt; i++) r.push(wide.length ? wide.shift() : tall.shift());
        }
        rows.push(r.filter(Boolean));
      });
      return rows;
    }
    var totalRows = counts.length;
    var wTotal = wide.length, wUsed = 0;
    counts.forEach(function (cnt, idx) {
      var targetW = Math.round(((idx + 1) * wTotal) / totalRows) - wUsed;
      targetW = Math.min(targetW, wide.length, Math.max(1, cnt - 1));
      var r = [];
      var wTake = [];
      for (var i = 0; i < targetW; i++) { wTake.push(wide.shift()); wUsed++; }
      var tTake = [];
      while (wTake.length + tTake.length < cnt) {
        if (tall.length) tTake.push(tall.shift());
        else if (wide.length) { wTake.push(wide.shift()); wUsed++; }
        else break;
      }
      var mode = idx % 3;
      if (mode === 0) r = wTake.concat(tTake);
      else if (mode === 1) r = tTake.concat(wTake);
      else {
        var mid = Math.floor(tTake.length / 2);
        r = tTake.slice(0, mid).concat(wTake, tTake.slice(mid));
      }
      rows.push(r.filter(Boolean));
    });
    return rows;
  }

  function visibleCards(arch) {
    return Array.prototype.slice.call(arch.querySelectorAll('.bfk-card:not(.is-hidden)'));
  }

  function layoutMasonry(arch) {
    var grid = arch.querySelector('.bfk-masonry');
    if (!grid) return;
    var W = grid.clientWidth || window.innerWidth;
    var allCards = Array.prototype.slice.call(arch.querySelectorAll('.bfk-card'));
    var vis = allCards.filter(function (c) { return !c.classList.contains('is-hidden'); });
    var hid = allCards.filter(function (c) { return c.classList.contains('is-hidden'); });

    var counts = rowPattern(vis.length, W);
    var rows = composeRows(vis, counts, W);
    var frag = document.createDocumentFragment();

    rows.forEach(function (row) {
      var sumA = row.reduce(function (acc, c) { return acc + aspectOf(c); }, 0) || 1;
      var rowH = Math.round(W / sumA);
      var rowEl = document.createElement('div');
      rowEl.className = 'bfk-row';
      rowEl.style.height = rowH + 'px';
      row.forEach(function (card) {
        var a = aspectOf(card);
        var pct = (a / sumA) * 100;
        card.style.width = pct.toFixed(4) + '%';
        card.style.height = '100%';
        var img = card.querySelector('img');
        var nn = +card.getAttribute('data-n');
        var L = LAND[nn];
        var F = frameOf(nn);
        if (img) {
          var pos = (F && F.pos) ? F.pos : (isLand(card) ? (L ? L[1] : '50% 25%') : '50% 25%');
          img.style.objectPosition = pos;
          var pp = posParts(pos);
          if (pp) { img.style.setProperty('--bfk-ox', pp[0]); img.style.setProperty('--bfk-oy', pp[1]); }
          if (F && F.zoom && +F.zoom !== 1) img.style.setProperty('--bfk-scale', String(+F.zoom));
          else img.style.removeProperty('--bfk-scale');
        }
        rowEl.appendChild(card);
      });
      frag.appendChild(rowEl);
    });
    hid.forEach(function (c) { frag.appendChild(c); });
    grid.innerHTML = '';
    grid.appendChild(frag);
  }

  function bindFilters(arch) {
    var bar = arch.querySelector('.bfk-filters');
    var glide = arch.querySelector('.bfk-filters__glide');
    var pills = Array.prototype.slice.call(arch.querySelectorAll('.bfk-pill'));

    function moveGlide(active) {
      if (!glide || !active) return;
      glide.style.width = active.offsetWidth + 'px';
      glide.style.height = active.offsetHeight + 'px';
      glide.style.transform = 'translate3d(' + (active.offsetLeft - 5) + 'px, ' + (active.offsetTop - 5) + 'px, 0)';
    }
    requestAnimationFrame(function () { moveGlide(pills[0]); });
    window.addEventListener('resize', function () {
      var cur = bar.querySelector('.bfk-pill[aria-pressed="true"]');
      moveGlide(cur);
    }, { passive: true });

    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('.bfk-pill');
      if (!btn) return;
      var cat = btn.getAttribute('data-cat');
      pills.forEach(function (p) { p.setAttribute('aria-pressed', String(p === btn)); });
      moveGlide(btn);
      arch.querySelectorAll('.bfk-card').forEach(function (c) {
        var show = cat === 'all' || c.getAttribute('data-cat') === cat;
        c.classList.toggle('is-hidden', !show);
      });
      layoutMasonry(arch);
    });
  }

  /* -------------------------------------- 4. BORDERLESS FULL-BLEED VIDEOS */
  var REELS = [
    { id: 'reel-01', title: 'Hibba', tag: 'Mehndi & Night Lights', src: '/assets/reels/reel-01.mp4', poster: '/assets/reels/reel-01-poster.jpg' },
    { id: 'reel-02', title: 'Mahnoor & Bilal', tag: 'Destination Film', src: '/assets/reels/reel-02.mp4', poster: '/assets/reels/reel-02-poster.jpg' },
    { id: 'reel-03', title: 'Garden Editorial', tag: 'Portrait Cinema', src: '/assets/reels/reel-03.mp4', poster: '/assets/reels/reel-03-poster.jpg' },
    { id: 'reel-04', title: 'Shanzay', tag: 'Nikkah Film', src: '/assets/reels/reel-04.mp4', poster: '/assets/reels/reel-04-poster.jpg' }
  ];

  function buildVideos(sec) {
    if (sec.querySelector('.bfk-cinema')) return;
    sec.classList.add('bfk-cinema-host');

    var wrap = document.createElement('div');
    wrap.className = 'bfk-cinema';
    var items = REELS.map(function (r, idx) {
      return '<article class="bfk-reel" data-reel-idx="' + idx + '">' +
        '<img class="bfk-reel__poster" src="' + r.poster + '" alt="' + r.title + ' wedding film poster by byfaisalkhan" loading="eager" decoding="async">' +
        '<video src="' + r.src + '" poster="' + r.poster + '" muted loop playsinline preload="auto" aria-label="' + r.title + ' wedding film by byfaisalkhan"></video>' +
        '<div class="bfk-reel__scrim" aria-hidden="true"></div>' +
        '<div class="bfk-reel__bar">' +
          '<div class="bfk-reel__meta">' +
            '<span class="bfk-reel__tag">' + r.tag + '</span>' +
            '<span class="bfk-reel__name">' + r.title + '</span>' +
          '</div>' +
          '<div class="bfk-reel__controls">' +
            '<button type="button" class="bfk-reel__btn" data-action="mute" aria-label="Toggle sound" title="Toggle sound">🔇</button>' +
            '<button type="button" class="bfk-reel__btn" data-action="expand" aria-label="Watch full film" title="Watch full film">⤢</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');

    wrap.innerHTML =
      '<header class="bfk-cinema__head">' +
        '<div>' +
          '<p class="bfk-sec__eyebrow"><span class="bfk-hero__rule" aria-hidden="true"></span>Cinema <span class="bfk-hero__dot">·</span> byfaisalkhan</p>' +
          '<h2 class="bfk-cinema__title">Wedding Films, In Motion.</h2>' +
          '<p class="bfk-cinema__sub">Real wedding reels and editorial films captured by byfaisalkhan. Tap any frame to watch full screen with sound.</p>' +
        '</div>' +
        '<a class="bfk-cinema__ig" href="https://www.instagram.com/byfaisalkhan/reels/" target="_blank" rel="noopener">All Reels on @byfaisalkhan ↗</a>' +
      '</header>' +
      '<div class="bfk-cinema__grid">' + items + '</div>';
    sec.appendChild(wrap);

    var vids = Array.prototype.slice.call(wrap.querySelectorAll('video'));
    vids.forEach(function (v) {
      var markReady = function () { v.classList.add('is-ready'); };
      v.addEventListener('playing', markReady);
      v.addEventListener('loadeddata', markReady);
      if (v.readyState >= 2) markReady();
    });
    if (!reduced && 'IntersectionObserver' in window) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var v = en.target;
          if (en.isIntersecting) { v.play().catch(function () {}); }
          else { v.pause(); }
        });
      }, { threshold: 0.25 });
      vids.forEach(function (v) { vio.observe(v); });
    }

    wrap.addEventListener('click', function (e) {
      var reel = e.target.closest('.bfk-reel');
      if (!reel) return;
      var idx = +reel.getAttribute('data-reel-idx');
      var muteBtn = e.target.closest('[data-action="mute"]');
      var v = reel.querySelector('video');
      if (muteBtn && v) {
        e.stopPropagation();
        v.muted = !v.muted;
        if (!v.muted) v.play().catch(function () {});
        muteBtn.textContent = v.muted ? '🔇' : '🔊';
        return;
      }
      openVideoLightbox(REELS[idx]);
    });
  }

  /* -------------------------------------- 5. GOOGLE REVIEWS SECTION */
  function buildReviews(sec) {
    if (sec.querySelector('.bfk-reviews')) return;
    sec.classList.add('bfk-reviews-host');

    var googleUrl = 'https://www.google.com/search?q=byfaisalkhan+Islamabad+wedding+photographer';
    var wrap = document.createElement('div');
    wrap.className = 'bfk-reviews';
    wrap.innerHTML =
      '<header class="bfk-reviews__head">' +
        '<div>' +
          '<p class="bfk-sec__eyebrow bfk-sec__eyebrow--dark"><span class="bfk-hero__rule" aria-hidden="true"></span>Client Words <span class="bfk-hero__dot">·</span> Google Reviews</p>' +
          '<h2 class="bfk-reviews__title">Trusted by couples across<br>Islamabad, Rawalpindi &amp; Lahore.</h2>' +
          '<p class="bfk-reviews__sub">Every celebration is delivered with care — from intimate Nikkahs to multi-day destination weddings. Recently celebrated with us? Leave a verified review on Google.</p>' +
        '</div>' +
        '<div class="bfk-reviews__actions">' +
          '<a class="bfk-reviews__btn bfk-reviews__btn--primary" id="bfkGoogleReviewCta" href="' + googleUrl + '" target="_blank" rel="noopener">Leave a Google Review ↗</a>' +
          '<a class="bfk-reviews__btn bfk-reviews__btn--glass" href="/reviews/">Write Studio Review</a>' +
        '</div>' +
      '</header>' +
      '<div class="bfk-reviews__grid">' +
        '<article class="bfk-review-card">' +
          '<span class="bfk-review-card__tag">Editorial Approach</span>' +
          '<p class="bfk-review-card__quote">“Calm, unobtrusive presence throughout the entire event — letting real moments breathe while crafting timeless portraits.”</p>' +
          '<div class="bfk-review-card__foot">Weddings &amp; Intimate Celebrations · Islamabad</div>' +
        '</article>' +
        '<article class="bfk-review-card">' +
          '<span class="bfk-review-card__tag">Cinema &amp; Stills</span>' +
          '<p class="bfk-review-card__quote">“From multi-day Baraat and Walima productions to quiet Nikkah mornings, every gallery and film is graded like a fine-art print.”</p>' +
          '<div class="bfk-review-card__foot">Multi-Day Coverage · Rawalpindi &amp; Lahore</div>' +
        '</article>' +
        '<article class="bfk-review-card">' +
          '<span class="bfk-review-card__tag">Verified Client Reviews</span>' +
          '<p class="bfk-review-card__quote">“Your review on Google helps future couples find byfaisalkhan across Islamabad and Pakistan.”</p>' +
          '<div class="bfk-review-card__foot"><a href="' + googleUrl + '" target="_blank" rel="noopener" style="color:#141416;text-decoration:underline;text-underline-offset:4px;">Read &amp; post on Google →</a></div>' +
        '</article>' +
      '</div>';
    sec.appendChild(wrap);

    /* If deliver/site-config.json has a direct google_review_url configured, wire it automatically */
    fetch('/deliver/site-config.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (cfg) {
      if (cfg && cfg.google_review_url) {
        var cta = document.getElementById('bfkGoogleReviewCta');
        if (cta) cta.href = cfg.google_review_url;
      }
    }).catch(function () {});
  }

  /* -------------------------------------- 6. PHOTO & VIDEO LIGHTBOX */
  function ensureLightbox() {
    if (lb) return lb;
    lb = document.createElement('div');
    lb.className = 'bfk-darkroom';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<button type="button" class="bfk-darkroom__close" aria-label="Close">×</button>' +
      '<button type="button" class="bfk-darkroom__nav bfk-darkroom__nav--prev" aria-label="Previous">‹</button>' +
      '<div class="bfk-darkroom__stage"></div>' +
      '<button type="button" class="bfk-darkroom__nav bfk-darkroom__nav--next" aria-label="Next">›</button>';
    document.body.appendChild(lb);

    lb.querySelector('.bfk-darkroom__close').addEventListener('click', closeLightbox);
    lb.querySelector('.bfk-darkroom__nav--prev').addEventListener('click', function () { stepLightbox(-1); });
    lb.querySelector('.bfk-darkroom__nav--next').addEventListener('click', function () { stepLightbox(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if (!lb || lb.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
    return lb;
  }

  function renderPhotoLightbox() {
    var card = lbList[lbIdx];
    if (!card) return;
    var n = +card.getAttribute('data-n');
    var cat = CAT_LABEL[card.getAttribute('data-cat')] || '';
    var stage = lb.querySelector('.bfk-darkroom__stage');
    stage.innerHTML =
      '<img src="' + base(n) + '.jpg" alt="' + cat + ' photograph by byfaisalkhan">' +
      '<div class="bfk-darkroom__meta">Frame ' + pad(n) + ' · ' + cat + ' · byfaisalkhan</div>';
    lb.querySelector('.bfk-darkroom__nav--prev').style.display = '';
    lb.querySelector('.bfk-darkroom__nav--next').style.display = '';
  }

  function openLightbox(list, card, trigger) {
    ensureLightbox();
    lbList = list;
    lbIdx = Math.max(0, list.indexOf(card));
    lastFocus = trigger;
    renderPhotoLightbox();
    lb.hidden = false;
    document.documentElement.classList.add('bfk-darkroom-open');
    requestAnimationFrame(function () { lb.classList.add('is-open'); });
    lb.querySelector('.bfk-darkroom__close').focus({ preventScroll: true });
  }

  function openVideoLightbox(reel) {
    ensureLightbox();
    lbList = [];
    var stage = lb.querySelector('.bfk-darkroom__stage');
    stage.innerHTML =
      '<video src="' + reel.src + '" poster="' + reel.poster + '" controls autoplay playsinline></video>' +
      '<div class="bfk-darkroom__meta">' + reel.title + ' · ' + reel.tag + ' · byfaisalkhan</div>';
    lb.querySelector('.bfk-darkroom__nav--prev').style.display = 'none';
    lb.querySelector('.bfk-darkroom__nav--next').style.display = 'none';
    lb.hidden = false;
    document.documentElement.classList.add('bfk-darkroom-open');
    requestAnimationFrame(function () { lb.classList.add('is-open'); });
    lb.querySelector('.bfk-darkroom__close').focus({ preventScroll: true });
  }

  function stepLightbox(dir) {
    if (!lbList.length) return;
    lbIdx = (lbIdx + dir + lbList.length) % lbList.length;
    renderPhotoLightbox();
  }

  function closeLightbox() {
    if (!lb || lb.hidden) return;
    var vid = lb.querySelector('video');
    if (vid) vid.pause();
    lb.classList.remove('is-open');
    document.documentElement.classList.remove('bfk-darkroom-open');
    setTimeout(function () { lb.hidden = true; }, reduced ? 0 : 280);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  /* ------------------------------------------------ 7. DOCK FOOTER FADE */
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

  /* ------------------------------------------------------------ MOUNT */
  function mount() {
    var home = document.getElementById('home');
    if (home) buildHero(home);
    var work = document.getElementById('weddings');
    if (work) buildWork(work);
    var videos = document.getElementById('videos');
    if (videos) buildVideos(videos);
    var reviews = document.getElementById('reviews');
    if (reviews) buildReviews(reviews);
    queueDock();
  }

  function start() {
    runOpeningCurtain();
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


  /* Apply hero / about framing from FRAMING (studio-frame tool) */
  function applyFramingVars() {
    var root = document.documentElement.style;
    var hd = posParts(FRAMING.hero.desktop.pos), hm = posParts(FRAMING.hero.mobile.pos), ab = posParts(FRAMING.about.pos);
    if (hd) { root.setProperty('--bfk-hero-x', hd[0]); root.setProperty('--bfk-hero-y', hd[1]); }
    if (hm) { root.setProperty('--bfk-hero-mx', hm[0]); root.setProperty('--bfk-hero-my', hm[1]); }
    root.setProperty('--bfk-hero-zoom', String(FRAMING.hero.desktop.zoom || 1));
    root.setProperty('--bfk-hero-mzoom', String(FRAMING.hero.mobile.zoom || 1));
    if (ab) { root.setProperty('--bfk-about-x', ab[0]); root.setProperty('--bfk-about-y', ab[1]); }
    root.setProperty('--bfk-about-zoom', String(FRAMING.about.zoom || 1));
  }
  applyFramingVars();

  /* Replace #about portrait with BFK's portrait photo */
  function patchAboutPhoto() {
    var sec = document.getElementById('about');
    if (!sec) return false;
    var img = sec.querySelector('img');
    if (!img) return false;
    if (img.dataset.bfkAboutPatched) return true;
    img.dataset.bfkAboutPatched = '1';
    img.src = '/assets/about-faisal.webp?v=2';
    img.onerror = function() { img.onerror = null; img.src = '/assets/about-faisal.jpg?v=2'; };
    img.alt = 'Faisal Khan — Founder & Lead Photographer, byfaisalkhan';
    return true;
  }
  if (!patchAboutPhoto()) {
    var obs = new MutationObserver(function() { if (patchAboutPhoto()) obs.disconnect(); });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function() { patchAboutPhoto(); obs.disconnect(); }, 6000);
  }

})();
