/* === byfaisalkhan.com — iOS 27 Liquid Glass Motion & Navigation Engine ===
 * - Top scroll progress hairline
 * - Subtle ambient platinum orbs
 * - Floating iOS 27 Liquid Glass Quick-Nav Dock (Work, Cinema, Packages, Mood Board, Inquire)
 * - Header glassmorphism & unified nav links (zero yellow, zero tap-blink overlays)
 * - Below-fold smooth reveals
 */
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isHome = location.pathname === '/' || location.pathname === '/index.html';

  /* Safe no-op API for any callers expecting window.BFKMotion (zero full-screen tap blinks) */
  window.BFKMotion = {
    splash: function (_x, _y, _opts, applyFn) { if (typeof applyFn === 'function') applyFn(); },
    clickCoords: function (_ev, el) {
      if (el && el.getBoundingClientRect) {
        var r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      }
      return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    }
  };

  /* 1. Top Scroll Progress Hairline */
  function mountScrollProgress() {
    if (document.querySelector('.bfk-scroll-progress')) return;
    var wrap = document.createElement('div');
    wrap.className = 'bfk-scroll-progress';
    wrap.setAttribute('aria-hidden', 'true');
    var bar = document.createElement('div');
    bar.className = 'bfk-scroll-progress__bar';
    wrap.appendChild(bar);
    document.body.appendChild(wrap);

    var ticking = false;
    function update() {
      ticking = false;
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var pct = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = 'scaleX(' + pct.toFixed(4) + ')';
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* 2. Ambient Orbs + Floating Liquid Glass Quick-Nav Dock (Homepage) */
  function mountChrome() {
    if (!isHome) return;

    if (!document.querySelector('.bfk-ambient-orbs')) {
      var orbs = document.createElement('div');
      orbs.className = 'bfk-ambient-orbs';
      orbs.setAttribute('aria-hidden', 'true');
      orbs.innerHTML = '<div class="bfk-orb bfk-orb--1"></div><div class="bfk-orb bfk-orb--2"></div>';
      document.body.insertBefore(orbs, document.body.firstChild);
    }

    if (!document.querySelector('.bfk-glass-dock')) {
      var dock = document.createElement('nav');
      dock.className = 'bfk-glass-dock';
      dock.setAttribute('aria-label', 'Quick studio navigation');
      dock.innerHTML =
        '<button type="button" data-dock-scroll="#weddings">Work</button>' +
        '<button type="button" data-dock-scroll="#videos">Cinema</button>' +
        '<a href="/packages/">Packages</a>' +
        '<a href="/moodboard/" class="bfk-dock-hide-sm">Mood Board</a>' +
        '<a href="/inquire/" class="bfk-dock-primary">Inquire</a>';
      document.body.appendChild(dock);

      var syncDock = function () { dock.classList.toggle('is-visible', window.scrollY > 360); };
      syncDock();
      window.addEventListener('scroll', syncDock, { passive: true });

      dock.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-dock-scroll]');
        if (!btn) return;
        var target = document.querySelector(btn.getAttribute('data-dock-scroll'));
        if (target) target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      });
    }
  }

  /* 3. Liquid Glass Header & Unified Nav Injection */
  function bindGlassHeader() {
    var hdr = document.querySelector('header');
    if (!hdr) return;
    if (!hdr.dataset.bfkBound) {
      hdr.dataset.bfkBound = '1';
      var onScroll = function () { hdr.classList.toggle('atelier-glass', window.scrollY > 36); };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    /* Ensure Mood Board & Packages & Inquire (/inquire/) are cleanly linked in desktop nav */
    var ul = hdr.querySelector('ul');
    if (ul && !ul.dataset.bfkNavUpgraded) {
      ul.dataset.bfkNavUpgraded = '1';
      var links = ul.querySelectorAll('a');
      links.forEach(function (a) {
        var h = a.getAttribute('href') || '';
        if (h === '/inquiry/' || h === '#contact') {
          a.setAttribute('href', '/inquire/');
        }
      });
      if (!ul.querySelector('a[href="/moodboard/"]')) {
        var li = document.createElement('li');
        li.innerHTML = '<a href="/moodboard/" class="hover:text-white transition-colors">Mood Board</a>';
        ul.appendChild(li);
      }
    }
    /* Rewrite any remaining header/mobile menu Inquire links to /inquire/ */
    hdr.querySelectorAll('a[href="/inquiry/"], a[href*="wa.me"]').forEach(function (a) {
      if (/inquir|book/i.test(a.textContent || '')) {
        a.setAttribute('href', '/inquire/');
        a.removeAttribute('target');
        a.removeAttribute('rel');
      }
    });
  }

  /* 4. Smooth Below-Fold Reveals */
  function bindReveals() {
    if (reduced || !('IntersectionObserver' in window)) return;
    var targets = document.querySelectorAll('#about > div, #contact > div, #reviews > div');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) {
      if (!el.classList.contains('atelier-reveal')) {
        el.classList.add('atelier-reveal');
        io.observe(el);
      }
    });
  }

  function boot() {
    mountScrollProgress();
    mountChrome();
    bindGlassHeader();
    bindReveals();
    var root = document.getElementById('root');
    if (root && 'MutationObserver' in window) {
      var t = null;
      new MutationObserver(function () {
        clearTimeout(t);
        t = setTimeout(function () {
          bindGlassHeader();
          bindReveals();
        }, 80);
      }).observe(root, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
