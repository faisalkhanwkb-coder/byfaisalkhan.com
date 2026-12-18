/* byfaisalkhan.com — Atelier Interactive Enhancement (zero deps, LCP-safe, respects reduced-motion) */
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* 1. Floating Liquid Glass header on scroll */
  function bindGlassHeader() {
    var hdr = document.querySelector('header');
    if (!hdr) return;
    var onScroll = function () { hdr.classList.toggle('atelier-glass', window.scrollY > 24); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 2. Archival print-mat framing + contact-sheet stamps on gallery figures/cards (outside image frame) */
  function enhanceMats() {
    var grids = document.querySelectorAll('#root .grid, .list');
    grids.forEach(function (grid) {
      var imgs = grid.querySelectorAll('img');
      if (imgs.length < 2) return;
      var items = Array.prototype.filter.call(grid.children, function (el) {
        return el.querySelector && el.querySelector('img') && !el.closest('[data-atelier-skip]');
      });
      if (items.length < 2) return;
      var total = String(items.length).padStart(2, '0');
      items.forEach(function (item, idx) {
        if (item.dataset.atelierMat) return;
        item.dataset.atelierMat = '1';
        /* Never wrap full-bleed hero banners */
        var rect = item.getBoundingClientRect();
        if (rect.top < 120 && rect.height > window.innerHeight * 0.65) return;
        item.classList.add('atelier-mat');
        if (item.classList.contains('card') && !item.querySelector('.atelier-stamp')) {
          var ph = item.querySelector('.photo');
          if (ph) {
            var st = document.createElement('div');
            st.className = 'atelier-stamp';
            var city = (item.dataset.city || 'ISLAMABAD').toUpperCase();
            st.innerHTML = '<span>' + String(idx + 1).padStart(2, '0') + ' / ' + total + '</span><em>' + city + '</em>';
            ph.insertAdjacentElement('afterend', st);
          }
        }
        if (!item.querySelector('.atelier-stamp') && !item.classList.contains('card')) {
          var stamp = document.createElement('div');
          stamp.className = 'atelier-stamp';
          var num = String(idx + 1).padStart(2, '0');
          stamp.innerHTML = '<span>' + num + ' / ' + total + '</span><em>ATELIER · ISLAMABAD</em>';
          item.appendChild(stamp);
        }
      });
      if (items.length >= 4 && !grid.classList.contains('list')) {
        grid.classList.add('atelier-asym');
      }
    });
  }

  /* 3. Below-the-fold staggered scroll-reveal (NEVER hides hero or above-the-fold content) */
  function bindReveals() {
    if (reduced || !('IntersectionObserver' in window)) return;
    var vh = window.innerHeight || 800;
    var targets = Array.prototype.slice.call(document.querySelectorAll('section, .card, .atelier-mat')).filter(function (el) {
      if (el.dataset.atelierRev) return false;
      var r = el.getBoundingClientRect();
      /* Strictly below the fold only — hero & first screen stay opacity:1 at first paint */
      return r.top > vh * 0.92;
    });
    if (!targets.length) return;
    var io = new IntersectionObserver(function (entries) {
      var batch = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.style.setProperty('--at-delay', Math.min(batch * 35, 175) + 'ms');
        en.target.classList.add('is-in');
        io.unobserve(en.target);
        batch++;
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.06 });
    targets.forEach(function (el) {
      el.dataset.atelierRev = '1';
      el.classList.add('atelier-reveal');
      io.observe(el);
    });
  }

  /* 4. Elastic gliding pill for Shoot Locations filter segments */
  function bindGlidingPills() {
    document.querySelectorAll('.seg').forEach(function (seg) {
      if (seg.dataset.atelierGlide) return;
      seg.dataset.atelierGlide = '1';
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
      seg.addEventListener('click', function () { requestAnimationFrame(move); });
      window.addEventListener('resize', move, { passive: true });
    });
  }

  /* 5. Subtle desktop-only magnetic booking CTA (<= 5px pull) */
  function bindMagneticCtas() {
    if (reduced || !fine) return;
    document.querySelectorAll('a.book, a[href*="inquiry"], a[href*="wa.me"]').forEach(function (btn) {
      if (btn.dataset.atelierMag) return;
      btn.dataset.atelierMag = '1';
      btn.classList.add('atelier-cta');
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 4.5;
        var dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 4.5;
        btn.style.transform = 'translate3d(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px,0)';
      });
      btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
    });
  }

  function runAll() {
    bindGlassHeader();
    enhanceMats();
    bindGlidingPills();
    bindMagneticCtas();
    bindReveals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(runAll, 120); });
  } else {
    setTimeout(runAll, 120);
  }
  /* Re-run once React SPA mounts or route changes */
  var root = document.getElementById('root');
  if (root && 'MutationObserver' in window) {
    var t = null;
    new MutationObserver(function () {
      clearTimeout(t);
      t = setTimeout(runAll, 160);
    }).observe(root, { childList: true, subtree: true });
  }
})();
