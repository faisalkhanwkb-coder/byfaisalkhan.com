/* === byfaisalkhan.com — Fine-Art Atelier + Animation Lab Motion Engine ===
 * Ports Animation Lab effects into byfaisalkhan.com & /shoot-locations/:
 * - Paint Splash & BFK Logo Wipe transition (Demos 3 & 7) in warm atelier tones
 * - Ambient floating studio light orbs + editorial index chips
 * - Floating Service Pill Burst (Demo 6)
 * - Floating Liquid Glass Quick-Nav Pill (Demo 4) + scroll progress hairline
 * - Elastic gliding filter pills (Demo 3) + Magnetic CTAs (Demo 2)
 * - Archival #FBF8F4 print-mat framing + contact-sheet stamps + below-fold reveals
 */
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var isLocations = location.pathname.indexOf('/shoot-locations') === 0;
  var isHome = location.pathname === '/' || location.pathname === '/index.html';

  /* =========================================================================
   * 0. Shared Paint Splash & BFK Logo Wipe Engine (window.BFKMotion)
   * ========================================================================= */
  var splashTimers = [];
  var splashHost = null;

  function clearSplashTimers() {
    while (splashTimers.length) clearTimeout(splashTimers.pop());
  }

  function clickCoords(ev, el) {
    /* Always burst from the exact centre of the clicked pill/button/link. */
    if (el && el.getBoundingClientRect) {
      var rc = el.getBoundingClientRect();
      if (rc.width || rc.height) return { x: rc.left + rc.width / 2, y: rc.top + rc.height / 2 };
    }
    if (ev && typeof ev.clientX === 'number' && (ev.clientX !== 0 || ev.clientY !== 0)) {
      return { x: ev.clientX, y: ev.clientY };
    }
    if (el && el.getBoundingClientRect) {
      var r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  }

  function splash(x, y, opts, applyFn) {
    /* BFK 18 Dec 2026: no full-screen blink/flash/paint-splash on taps — apply instantly, no overlay. */
    if (typeof applyFn === 'function') applyFn();
    return;
    opts = opts || {};
    var mode = opts.mode || 'paint'; // 'paint' | 'logo'
    var tint = opts.tint || (mode === 'logo' ? '#161411' : '#C9A24B');
    var total = opts.duration || (mode === 'logo' ? 620 : 460);
    if (reduced) {
      if (typeof applyFn === 'function') applyFn();
      return;
    }
    clearSplashTimers();
    if (splashHost && splashHost.parentNode) splashHost.parentNode.removeChild(splashHost);

    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var r = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)) + 52;
    var inMs = Math.round(total * 0.42);
    var holdMs = Math.round(total * 0.16);
    var outMs = total - inMs - holdMs;
    var isLogo = mode === 'logo';
    var ink = (tint.toUpperCase() === '#C9A24B' || tint.toUpperCase() === '#DFBA66') ? '#161411' : '#DFBA66';

    var host = document.createElement('div');
    host.className = 'bfk-splash-overlay';
    host.setAttribute('aria-hidden', 'true');

    var curtain = document.createElement('div');
    curtain.className = 'bfk-splash-curtain';
    curtain.style.background = tint;
    curtain.style.clipPath = 'circle(0px at ' + x + 'px ' + y + 'px)';
    curtain.style.webkitClipPath = 'circle(0px at ' + x + 'px ' + y + 'px)';
    curtain.style.transform = 'translate3d(0, 0, 0)';
    curtain.style.transition = 'clip-path ' + inMs + 'ms cubic-bezier(0.65, 0, 0.35, 1), -webkit-clip-path ' + inMs + 'ms cubic-bezier(0.65, 0, 0.35, 1)';

    var sheen = document.createElement('div');
    sheen.className = 'bfk-splash-sheen';
    curtain.appendChild(sheen);

    var logoEl = null;
    if (isLogo) {
      logoEl = document.createElement('div');
      logoEl.className = 'bfk-splash-logo';
      logoEl.style.color = ink;
      logoEl.style.transition = 'opacity ' + Math.round(total * 0.18) + 'ms ease-out, transform ' + Math.round(total * 0.28) + 'ms cubic-bezier(0.22, 1, 0.36, 1)';
      logoEl.innerHTML = '<div class="bfk-splash-monogram">BFK</div><div class="bfk-splash-sub">byfaisalkhan</div>';
      curtain.appendChild(logoEl);
    }

    host.appendChild(curtain);
    document.body.appendChild(host);
    splashHost = host;

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        curtain.style.clipPath = 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)';
        curtain.style.webkitClipPath = 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)';
        if (logoEl) logoEl.classList.add('is-shown');
      });
    });

    splashTimers.push(setTimeout(function () {
      if (typeof applyFn === 'function') applyFn();
    }, inMs + Math.round(holdMs * 0.5)));

    splashTimers.push(setTimeout(function () {
      if (logoEl) logoEl.classList.remove('is-shown');
      if (isLogo) {
        curtain.style.transition = 'transform ' + outMs + 'ms cubic-bezier(0.76, 0, 0.24, 1)';
        curtain.style.transform = 'translate3d(0, -104%, 0)';
      } else {
        curtain.style.transition = 'clip-path ' + outMs + 'ms cubic-bezier(0.7, 0, 0.3, 1), -webkit-clip-path ' + outMs + 'ms cubic-bezier(0.7, 0, 0.3, 1)';
        curtain.style.clipPath = 'circle(0px at ' + x + 'px ' + y + 'px)';
        curtain.style.webkitClipPath = 'circle(0px at ' + x + 'px ' + y + 'px)';
      }
    }, inMs + holdMs));

    splashTimers.push(setTimeout(function () {
      if (host && host.parentNode) host.parentNode.removeChild(host);
      if (splashHost === host) splashHost = null;
    }, total + 80));
  }

  function staggerCards(nodes, maxCount) {
    if (reduced) return;
    var cap = maxCount || 14;
    var idx = 0;
    nodes.forEach(function (node) {
      if (node.hidden) return;
      node.classList.remove('bfk-stagger-in');
      node.style.animationDelay = '';
      if (idx < cap) {
        void node.offsetWidth;
        node.style.animationDelay = (idx * 50) + 'ms';
        node.classList.add('bfk-stagger-in');
      }
      idx++;
    });
  }

  function moveGlide(seg) {
    if (!seg) return;
    var pill = seg.querySelector('.atelier-glide');
    var active = seg.querySelector('button[aria-pressed="true"]') || seg.querySelector('button');
    if (!pill || !active) return;
    pill.style.width = active.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  }
  window.BFKMotion = {
    splash: splash,
    clickCoords: clickCoords,
    staggerCards: staggerCards,
    moveGlide: moveGlide
  };

  /* =========================================================================
   * 1. Scroll Progress Hairline + Ambient Floating Studio Orbs
   * ========================================================================= */
  function mountAmbientAndProgress() {
    if (!document.querySelector('.bfk-scroll-progress')) {
      var barWrap = document.createElement('div');
      barWrap.className = 'bfk-scroll-progress';
      barWrap.setAttribute('aria-hidden', 'true');
      var bar = document.createElement('div');
      bar.className = 'bfk-scroll-progress__bar';
      barWrap.appendChild(bar);
      document.body.appendChild(barWrap);

      var updateProgress = function () {
        var max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        var pct = Math.min(1, Math.max(0, window.scrollY / max));
        bar.style.transform = 'scaleX(' + pct.toFixed(4) + ')';
      };
      updateProgress();
      window.addEventListener('scroll', updateProgress, { passive: true });
      window.addEventListener('resize', updateProgress, { passive: true });
    }

    if (!reduced && !document.querySelector('.bfk-ambient-orbs')) {
      var orbs = document.createElement('div');
      orbs.className = 'bfk-ambient-orbs';
      orbs.setAttribute('aria-hidden', 'true');
      orbs.innerHTML = '<div class="bfk-orb bfk-orb--1"></div><div class="bfk-orb bfk-orb--2"></div><div class="bfk-orb bfk-orb--3"></div>';
      document.body.appendChild(orbs);
    }
  }

  /* =========================================================================
   * 2. Homepage Floating Index Chips + Service Pill Burst + Liquid Glass Dock
   * ========================================================================= */
  function mountHomeInteractiveWidgets() {
    if (!isHome) return;

    if (!document.querySelector('.bfk-float-chips')) {
      var chips = document.createElement('div');
      chips.className = 'bfk-float-chips';
      chips.setAttribute('aria-hidden', 'true');
      chips.innerHTML =
        '<div class="bfk-float-chip bfk-float-chip--tl">Atelier · Islamabad</div>' +
        '<div class="bfk-float-chip bfk-float-chip--tr">2026–27 Bookings Open</div>';
      document.body.appendChild(chips);
      var syncChips = function () { chips.classList.toggle('is-scrolled', window.scrollY > 240); };
      syncChips();
      window.addEventListener('scroll', syncChips, { passive: true });
    }

    /* Demo 6: Floating Service Pill Burst */
    if (!document.querySelector('.bfk-studio-burst-wrap')) {
      var pills = [
        { label: 'Signature Stills', x: 10, y: -58, rot: -4, delay: 0 },
        { label: 'Cinema Films', x: 158, y: -52, rot: 3, delay: 45 },
        { label: 'Islamabad & Nationwide', x: 6, y: -104, rot: 2, delay: 90 },
        { label: 'Custom Linen Albums', x: 178, y: -98, rot: -3, delay: 130 },
        { label: 'Same-Day Teasers', x: 54, y: -146, rot: -1, delay: 165 }
      ];
      var wrap = document.createElement('div');
      wrap.className = 'bfk-studio-burst-wrap';
      pills.forEach(function (p) {
        var span = document.createElement('span');
        span.className = 'bfk-burst-pill';
        span.textContent = p.label;
        span.style.setProperty('--bx', p.x + 'px');
        span.style.setProperty('--by', p.y + 'px');
        span.style.setProperty('--br', p.rot + 'deg');
        span.style.setProperty('--bd', p.delay + 'ms');
        wrap.appendChild(span);
      });
      var trig = document.createElement('button');
      trig.type = 'button';
      trig.className = 'bfk-studio-burst-trigger';
      trig.setAttribute('aria-expanded', 'false');
      trig.innerHTML = '<span class="bfk-studio-burst-dot" aria-hidden="true"></span><span>BFK Atelier</span>';
      wrap.appendChild(trig);
      document.body.appendChild(wrap);

      var setOpen = function (on) {
        wrap.classList.toggle('is-open', on);
        trig.setAttribute('aria-expanded', String(on));
      };
      wrap.addEventListener('mouseenter', function () { if (fine) setOpen(true); });
      wrap.addEventListener('mouseleave', function () { if (fine) setOpen(false); });
      trig.addEventListener('click', function (e) {
        var next = !wrap.classList.contains('is-open');
        setOpen(next);
        if (next) {
          var pt = clickCoords(e, trig);
          splash(pt.x, pt.y, { mode: 'paint', tint: '#C9A24B', duration: 420 });
        }
      });
    }

    /* Demo 4: Floating Liquid Glass Quick-Nav Dock */
    if (!document.querySelector('.bfk-glass-dock')) {
      var dock = document.createElement('nav');
      dock.className = 'bfk-glass-dock';
      dock.setAttribute('aria-label', 'Quick studio navigation');
      dock.innerHTML =
        '<button type="button" data-dock-scroll="#portfolio">Work</button>' +
        '<a href="/shoot-locations/" data-bfk-wipe="logo">Locations</a>' +
        '<a href="https://wa.me/923308918913?text=Hi%20BFK%2C%20I%27d%20like%20to%20inquire%20about%20wedding%20coverage" target="_blank" rel="noopener" class="bfk-dock-primary">Inquire</a>';
      document.body.appendChild(dock);

      var syncDock = function () { dock.classList.toggle('is-visible', window.scrollY > 360); };
      syncDock();
      window.addEventListener('scroll', syncDock, { passive: true });

      dock.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-dock-scroll]');
        if (!btn) return;
        var pt = clickCoords(e, btn);
        splash(pt.x, pt.y, { mode: 'paint', tint: '#A8742F', duration: 440 }, function () {
          var target = document.querySelector(btn.getAttribute('data-dock-scroll')) || document.querySelectorAll('section')[1];
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }
  }

  /* =========================================================================
   * 3. BFK Logo Wipe on Major Page Navigation + Paint Splash on Portfolio/CTA clicks
   * ========================================================================= */
  function bindNavigationWipes() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var href = a.getAttribute('href') || '';
      var isMajorNav =
        a.hasAttribute('data-bfk-wipe') ||
        href === '/shoot-locations/' ||
        href === '/shoot-locations' ||
        (isLocations && (href === '/' || href === '../' || href === '/index.html'));

      if (isMajorNav && !reduced) {
        e.preventDefault();
        var pt = clickCoords(e, a);
        splash(pt.x, pt.y, { mode: 'logo', tint: '#161411', duration: 600 }, function () {
          window.location.href = a.href;
        });
      }
    });
  }

  /* =========================================================================
   * 4. Floating Liquid Glass Header on scroll
   * ========================================================================= */
  function bindGlassHeader() {
    var hdr = document.querySelector('header');
    if (!hdr) return;
    var onScroll = function () { hdr.classList.toggle('atelier-glass', window.scrollY > 36); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* =========================================================================
   * 5. Archival Print-Mat Framing + Contact-Sheet Studio Cues (outside image)
   * ========================================================================= */
  function enhanceMats() {
    var cards = [];
    document.querySelectorAll('#root section img').forEach(function (img) {
      if (img.closest('header') || img.closest('nav') || img.closest('.atelier-mat')) return;
      if (img.closest('.bfk-hero, .bfk-archive, .bfk-darkroom')) return;
      var rect = img.getBoundingClientRect();
      if (rect.width < 150 || rect.height < 120) return;
      if (rect.top < 120 && rect.width > window.innerWidth * 0.7) return;
      var wrap = img.closest('figure, a, [class*="card"], [class*="aspect"], [class*="overflow-hidden"]') || img.parentElement;
      if (!wrap || wrap.classList.contains('atelier-mat') || wrap.querySelectorAll('img').length > 2) return;
      cards.push(wrap);
    });
    var total = cards.length;
    cards.forEach(function (card, idx) {
      card.classList.add('atelier-mat');
      if (card.parentElement && card.parentElement.children.length >= 4 && !card.parentElement.classList.contains('atelier-asym')) {
        var cs = getComputedStyle(card.parentElement);
        if (cs.display === 'grid' && cs.gridTemplateColumns.split(' ').length >= 2) {
          card.parentElement.classList.add('atelier-asym');
        }
      }
      if (!card.querySelector('.atelier-stamp')) {
        var stamp = document.createElement('div');
        stamp.className = 'atelier-stamp';
        var num = String(idx + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
        stamp.innerHTML = '<span>' + num + '</span><span><em>ATELIER</em> &middot; ISLAMABAD</span>';
        card.appendChild(stamp);
      }
    });

    /* Hook any homepage portfolio category buttons to trigger a warm Paint Splash */
    if (isHome) {
      document.querySelectorAll('#root section button').forEach(function (btn) {
        if (btn.dataset.bfkSplashBtn) return;
        var txt = (btn.textContent || '').trim();
        if (!txt || txt.length > 28) return;
        btn.dataset.bfkSplashBtn = '1';
        btn.addEventListener('click', function (e) {
          var pt = clickCoords(e, btn);
          var tints = ['#C9A24B', '#2F2B27', '#A8742F', '#4E4038'];
          var tint = tints[Math.abs(txt.charCodeAt(0)) % tints.length];
          splash(pt.x, pt.y, { mode: 'paint', tint: tint, duration: 420 });
        });
      });
    }
  }

  /* =========================================================================
   * 6. Strictly Below-the-Fold Staggered Reveals (Hero stays opacity:1)
   * ========================================================================= */
  function bindReveals() {
    if (reduced || !('IntersectionObserver' in window)) return;
    var vh = window.innerHeight || 900;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

    document.querySelectorAll('.atelier-mat, .card, #root section h2').forEach(function (el, i) {
      if (el.dataset.atelierObs) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) return;
      el.dataset.atelierObs = '1';
      el.classList.add('atelier-reveal');
      el.style.setProperty('--at-delay', ((i % 4) * 75) + 'ms');
      io.observe(el);
    });
  }

  /* =========================================================================
   * 7. Elastic Gliding Pill for Segmented Filter Bars (Demo 3)
   * ========================================================================= */
  function bindGlidingPills() {
    document.querySelectorAll('.seg').forEach(function (seg) {
      if (seg.classList.contains('has-glide')) return;
      seg.classList.add('has-glide');
      var pill = document.createElement('span');
      pill.className = 'atelier-glide';
      pill.setAttribute('aria-hidden', 'true');
      seg.insertBefore(pill, seg.firstChild);
      var move = function () {
        var active = seg.querySelector('button[aria-pressed="true"]') || seg.querySelector('button');
        if (!active) return;
        pill.style.width = active.offsetWidth + 'px';
        pill.style.transform = 'translateX(' + active.offsetLeft + 'px)';
      };
      move();
      seg.addEventListener('click', function () {
        requestAnimationFrame(move);
        setTimeout(move, 260);
      });
      window.addEventListener('resize', move, { passive: true });
    });
  }

  /* =========================================================================
   * 8. Magnetic Primary CTA Buttons (Animation Lab Demo 2)
   * ========================================================================= */
  function bindMagneticCtas() {
    if (reduced || !fine) return;
    document.querySelectorAll('a.book, a[href*="inquiry"], a[href*="wa.me"], #root a[href*="shoot-locations"], #root section a.inline-flex').forEach(function (btn) {
      if (btn.dataset.atelierMag) return;
      btn.dataset.atelierMag = '1';
      btn.classList.add('atelier-cta');
      btn.addEventListener('pointerenter', function () { btn.classList.add('is-mag-hover'); });
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.24;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
        dx = Math.max(-12, Math.min(12, dx));
        dy = Math.max(-9, Math.min(9, dy));
        btn.style.transform = 'translate3d(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px,0) scale(1.03)';
      });
      btn.addEventListener('pointerleave', function () {
        btn.classList.remove('is-mag-hover');
        btn.style.transform = '';
      });
    });
  }

  function runAll() {
    mountAmbientAndProgress();
    mountHomeInteractiveWidgets();
    bindGlassHeader();
    enhanceMats();
    bindGlidingPills();
    bindMagneticCtas();
    bindReveals();
  }

  bindNavigationWipes();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(runAll, 100); });
  } else {
    setTimeout(runAll, 100);
  }
  var root = document.getElementById('root');
  if (root && 'MutationObserver' in window) {
    var t = null;
    new MutationObserver(function () {
      clearTimeout(t);
      t = setTimeout(runAll, 160);
    }).observe(root, { childList: true, subtree: true });
  }
})();
