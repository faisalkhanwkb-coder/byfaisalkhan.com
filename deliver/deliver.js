/* byfaisalkhan — client delivery gallery */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const U = {
    thumb: (id) => `https://lh3.googleusercontent.com/d/${id}=w800`,
    full: (id) => `https://lh3.googleusercontent.com/d/${id}=w1800`,
    hero: (id) => `https://lh3.googleusercontent.com/d/${id}=w2400`,
    download: (id) => `https://drive.google.com/uc?export=download&id=${id}`,
    embed: (id) => `https://drive.google.com/file/d/${id}/preview`,
    filmThumb: (id) => `https://drive.google.com/thumbnail?id=${id}&sz=w1200`,
    folder: (id) => `https://drive.google.com/drive/folders/${id}`,
  };
  const ICON_DL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M4 19h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICON_STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const BATCH = 60;
  const AUTO_LIMIT = 240; // infinite-scroll up to this many, then "Load More" so the review stays reachable

  // ---------- slug ----------
  const qs = new URLSearchParams(location.search);
  const pathSlug = (() => {
    const m = location.pathname.match(/\/deliver\/([^/?#]+)\/?$/);
    return m && !m[1].includes(".") ? decodeURIComponent(m[1]) : "";
  })();
  const slug = (qs.get("slug") || pathSlug || "").trim().toLowerCase();

  const state = { data: null, preview: false, filter: "all", list: [], rendered: 0, cols: 0, blocks: [], lbIndex: 0, films: [], filmIdx: 0, rating: 0, config: {} };

  // ---------- data ----------
  const isJson = (r) => (r.headers.get("content-type") || "").includes("application/json");
  async function load(pin) {
    const headers = {};
    if (pin) headers["x-delivery-pin"] = pin;
    let api = null;
    try {
      const r = await fetch(`/api/deliver?slug=${encodeURIComponent(slug)}`, { headers });
      if (isJson(r)) api = await r.json();
    } catch (_) { /* unreachable → fallback */ }
    if (api) return api;
    // Static CDN preview fallback (jsDelivr etc.)
    const r = await fetch(`preview-data/${encodeURIComponent(slug)}.json`);
    if (!r.ok) return { error: "Gallery not found" };
    const j = await r.json();
    j.source = "preview_snapshot";
    return j;
  }

  function normalise(d) {
    d.photoSections = (d.photoSections || []).map((s) => ({
      ...s,
      items: s.items.map((i) => ({ id: i.id, name: i.name, thumb: i.thumb || U.thumb(i.id), full: i.full || U.full(i.id), download: i.download || U.download(i.id), section: s.name })),
    }));
    d.photoSections.forEach((s) => (s.count = s.items.length));
    d.films = (d.films || []).map((f) => ({ ...f, title: f.title || f.name, thumb: f.thumb || U.filmThumb(f.id), embedUrl: f.embedUrl || U.embed(f.id), download: f.download || U.download(f.id) }));
    d.totalPhotos = d.photoSections.reduce((n, s) => n + s.count, 0);
    d.totalFilms = d.films.length;
    return d;
  }

  // ---------- hero ----------
  function nameHtml(n) {
    return esc(n).replace(/\s*(&amp;|\+|\band\b)\s*/i, ' <span class="amp">&amp;</span> ');
  }
  function eventLabel(c) { return [c.event_type, c.event_date, c.city].filter(Boolean).join(" · "); }
  function renderHero(c, heroUrl) {
    document.title = `${c.couple_name} · byfaisalkhan`;
    $("#coupleNames").innerHTML = nameHtml(c.couple_name);
    $("#metaEvent").textContent = [c.event_date, c.event_type].filter(Boolean).join(" · ");
    $("#metaCity").textContent = c.city || "";
    const img = $("#heroImg");
    const src = heroUrl || c.hero_url;
    if (src) { img.onload = () => img.classList.add("is-ready"); img.src = src; img.alt = c.couple_name; }
  }

  // ---------- photos ----------
  const colCount = () => (innerWidth < 768 ? 2 : innerWidth < 1200 ? 3 : 4);
  function renderPills() {
    const d = state.data, wrap = $("#pills");
    wrap.innerHTML = "";
    const mk = (key, label, count) => {
      const b = el("button", "pill" + (state.filter === key ? " is-active" : ""), `${esc(label)}<span>${count.toLocaleString()}</span>`);
      b.onclick = () => { state.filter = key; renderPills(); resetGrid(); };
      wrap.append(b);
    };
    mk("all", "All", d.totalPhotos);
    d.photoSections.forEach((s, i) => mk(String(i), s.name, s.count));
  }
  function resetGrid() {
    const d = state.data;
    state.list = state.filter === "all" ? d.photoSections.flatMap((s) => s.items) : d.photoSections[+state.filter].items;
    state.rendered = 0; state.blocks = []; state.cols = colCount(); state.autoUntil = AUTO_LIMIT;
    $("#masonry").innerHTML = "";
    renderMore();
  }
  function newBlock(title, count) {
    const host = $("#masonry");
    host.style.display = "block";
    const block = el("div", "block");
    if (title) block.append(el("div", "section-title", `<h3>${esc(title)}</h3><span class="label">${count.toLocaleString()} photos</span>`));
    const grid = el("div", "masonry");
    const cols = Array.from({ length: state.cols }, () => grid.appendChild(el("div", "col")));
    block.append(grid); host.append(block);
    const b = { section: title, cols }; state.blocks.push(b); return b;
  }
  function tile(item, index) {
    const t = el("div", "tile");
    t.dataset.i = index;
    const img = new Image();
    img.loading = "lazy"; img.decoding = "async"; img.alt = item.name;
    img.onload = () => t.classList.add("is-loaded");
    img.onerror = () => { if (!img.dataset.retry) { img.dataset.retry = 1; img.src = U.filmThumb(item.id).replace("w1200", "w800"); } };
    img.src = item.thumb;
    const dl = el("a", "tile__dl", ICON_DL);
    dl.href = item.download; dl.target = "_blank"; dl.rel = "noopener"; dl.title = "Download"; dl.setAttribute("aria-label", `Download ${item.name}`);
    dl.onclick = (e) => e.stopPropagation();
    t.append(img, dl);
    t.onclick = () => openLightbox(index);
    return t;
  }
  function renderMore() {
    const end = Math.min(state.rendered + BATCH, state.list.length);
    const counts = Object.fromEntries(state.data.photoSections.map((s) => [s.name, s.count]));
    for (let i = state.rendered; i < end; i++) {
      const item = state.list[i];
      let b = state.blocks[state.blocks.length - 1];
      const title = state.filter === "all" ? item.section : null;
      if (!b || (state.filter === "all" && b.section !== item.section)) b = newBlock(title, counts[item.section] || 0);
      let best = b.cols[0];
      for (const c of b.cols) if (c.offsetHeight < best.offsetHeight - 1) best = c;
      best.append(tile(item, i));
    }
    state.rendered = end;
    const lm = $("#loadMore");
    lm.hidden = end >= state.list.length;
    lm.textContent = `Load More · ${(state.list.length - end).toLocaleString()} remaining`;
  }
  const io = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting) && state.data && !$("#panel-photos").hidden && state.rendered < state.list.length && state.rendered < state.autoUntil) renderMore();
  }, { rootMargin: "1200px 0px" });
  let rT;
  addEventListener("resize", () => {
    clearTimeout(rT);
    rT = setTimeout(() => {
      if (!state.data || colCount() === state.cols) return;
      const keep = state.rendered; state.cols = colCount(); state.rendered = 0; state.blocks = []; $("#masonry").innerHTML = "";
      while (state.rendered < keep) renderMore();
    }, 200);
  });

  // ---------- lightbox ----------
  const lb = $("#lightbox"), lbImg = $("#lbImg"), stage = $(".lb__stage");
  function showLb(i) {
    const n = state.list.length; if (!n) return;
    state.lbIndex = (i + n) % n;
    const it = state.list[state.lbIndex];
    stage.classList.add("loading"); lbImg.classList.add("is-loading");
    lbImg.onload = () => { stage.classList.remove("loading"); lbImg.classList.remove("is-loading"); };
    lbImg.src = it.full; lbImg.alt = it.name;
    $("#lbCount").textContent = `${(state.lbIndex + 1).toLocaleString()} / ${n.toLocaleString()}`;
    $("#lbName").textContent = it.name;
    $("#lbSection").textContent = it.section;
    $("#lbDownload").href = it.download;
    [1, -1].forEach((k) => { const p = state.list[(state.lbIndex + k + n) % n]; if (p) new Image().src = p.full; });
  }
  function openLightbox(i) { lb.hidden = false; document.body.style.overflow = "hidden"; showLb(i); }
  function closeLightbox() { lb.hidden = true; document.body.style.overflow = ""; lbImg.removeAttribute("src"); }
  $("#lbPrev").onclick = () => showLb(state.lbIndex - 1);
  $("#lbNext").onclick = () => showLb(state.lbIndex + 1);
  $("#lbClose").onclick = closeLightbox;
  stage.onclick = (e) => { if (e.target === stage) closeLightbox(); };
  let tx = 0, ty = 0;
  lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) showLb(state.lbIndex + (dx < 0 ? 1 : -1));
    else if (dy > 90) closeLightbox();
  });
  addEventListener("keydown", (e) => {
    if (!lb.hidden) {
      if (e.key === "ArrowRight") showLb(state.lbIndex + 1);
      else if (e.key === "ArrowLeft") showLb(state.lbIndex - 1);
      else if (e.key === "Escape") closeLightbox();
    } else if (e.key === "Escape") document.querySelectorAll(".modal:not([hidden])").forEach(closeModal);
  });

  // ---------- films ----------
  function renderFilms() {
    const films = state.data.films, wrap = $("#films");
    wrap.innerHTML = "";
    $("#filmsEmpty").hidden = films.length > 0;
    $("#playAll").hidden = films.length === 0;
    films.forEach((f, i) => {
      const card = el("article", "film", `
        <div class="film__thumb" role="button" tabindex="0" aria-label="Play ${esc(f.title)}">
          <img src="${esc(f.thumb)}" alt="" loading="lazy"><span class="film__pill">VIDEO</span><span class="film__play">${ICON_PLAY}</span>
        </div>
        <div class="film__row"><div><div class="film__title">${esc(f.title)}</div><div class="film__dur">${esc(f.duration || "")}</div></div>
        <a class="btn btn--ghost btn--sm" href="${esc(f.download)}" target="_blank" rel="noopener">${ICON_DL}Download</a></div>`);
      $(".film__thumb", card).onclick = () => openFilm(i, false);
      wrap.append(card);
    });
  }
  function openFilm(i, queue) {
    const f = state.data.films[i]; if (!f) return;
    state.filmIdx = i;
    $("#filmTitle").textContent = f.title;
    $("#filmFrame").src = f.embedUrl;
    $("#filmDownload").href = f.download;
    $("#filmQueue").hidden = !(queue && i < state.data.films.length - 1);
    openModal($("#filmModal"));
  }
  $("#playAll").onclick = () => { switchTab("films"); openFilm(0, true); };
  $("#filmNext").onclick = () => openFilm(state.filmIdx + 1, true);

  // ---------- modals ----------
  function openModal(m) { m.hidden = false; document.body.style.overflow = "hidden"; }
  function closeModal(m) { m.hidden = true; document.body.style.overflow = ""; if (m.id === "filmModal") $("#filmFrame").src = "about:blank"; }
  document.querySelectorAll(".modal").forEach((m) => {
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) closeModal(m); });
  });
  $("#downloadAll").onclick = () => {
    const d = state.data;
    $("#dlMain").href = d.drive_folder_url;
    $("#dlMainCount").textContent = `${d.totalPhotos.toLocaleString()} photos${d.totalFilms ? ` · ${d.totalFilms} films` : ""}`;
    const rows = $("#dlRows"); rows.innerHTML = "";
    d.photoSections.forEach((s) => {
      const a = el("a", "dl__row", `<span>${esc(s.name)}<span class="muted">${s.count.toLocaleString()}</span></span><span class="dl__go">Open ↗</span>`);
      a.href = U.folder(s.folderId); a.target = "_blank"; a.rel = "noopener";
      rows.append(a);
    });
    openModal($("#dlModal"));
  };

  // ---------- tabs ----------
  function switchTab(name) {
    document.querySelectorAll(".tab").forEach((t) => { const on = t.dataset.tab === name; t.classList.toggle("is-active", on); t.setAttribute("aria-selected", on); });
    $("#panel-photos").hidden = name !== "photos";
    $("#panel-films").hidden = name !== "films";
    const nav = $("#gallery");
    if (nav.getBoundingClientRect().top < 0) scrollTo({ top: nav.offsetTop, behavior: "smooth" });
  }
  document.querySelectorAll(".tab").forEach((t) => (t.onclick = () => switchTab(t.dataset.tab)));

  // ---------- review ----------
  function setupReview(c) {
    $("#reviewCouple").textContent = c.couple_name;
    $("#reviewEvent").textContent = eventLabel(c);
    const stars = $("#stars");
    for (let i = 1; i <= 5; i++) {
      const s = el("button", "star", ICON_STAR);
      s.type = "button"; s.setAttribute("role", "radio"); s.setAttribute("aria-label", `${i} star${i > 1 ? "s" : ""}`);
      s.onclick = () => { state.rating = i; paint(i); };
      s.onmouseenter = () => paint(i);
      stars.append(s);
    }
    stars.onmouseleave = () => paint(state.rating);
    function paint(n) { [...stars.children].forEach((s, k) => { s.classList.toggle("is-on", k < n); s.setAttribute("aria-checked", k + 1 === state.rating); }); }

    $("#reviewForm").onsubmit = async (e) => {
      e.preventDefault();
      const text = $("#reviewText").value.trim(), err = $("#reviewError");
      if (!state.rating) { err.textContent = "Please choose a star rating."; err.hidden = false; return; }
      if (text.length < 3) { err.textContent = "Please write a few words."; err.hidden = false; return; }
      err.hidden = true;
      const btn = $("#reviewSubmit"); btn.disabled = true; btn.textContent = "Sending…";
      const review = { slug: c.slug, couple_name: c.couple_name, event_label: eventLabel(c), rating: state.rating, review_text: text };
      const formBody = new URLSearchParams({ "form-name": "client-reviews", ...Object.fromEntries(Object.entries(review).map(([k, v]) => [k, String(v)])) });
      const results = await Promise.allSettled([
        fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: formBody.toString() }).then((r) => r.ok),
        fetch("/api/submit-review", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(review) })
          .then((r) => (isJson(r) ? r.json() : {})).then((j) => j.ok === true),
      ]);
      const saved = results.some((r) => r.status === "fulfilled" && r.value === true);
      if (!saved && !state.preview) {
        btn.disabled = false; btn.textContent = "Submit Review";
        err.textContent = "Sorry, that didn't send. Please check your connection and try again."; err.hidden = false; return;
      }
      state.lastReview = review;
      $("#reviewForm").hidden = true; $("#reviewHead").hidden = true;
      $("#thanksStars").innerHTML = ICON_STAR.repeat(state.rating);
      $("#thanksName").textContent = `, ${c.couple_name}`;
      $("#previewNote").hidden = saved;
      $("#reviewThanks").hidden = false;
    };
    $("#copyGoogle").onclick = async () => {
      const r = state.lastReview; if (!r) return;
      const text = `${r.review_text}\n\n— ${r.couple_name}, ${r.event_label}`;
      try { await navigator.clipboard.writeText(text); }
      catch { const t = el("textarea"); t.value = text; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
      const url = state.config.google_review_url;
      $("#copiedNote").textContent = url ? "Copied — paste it into Google Reviews" : "Copied to clipboard";
      $("#copiedNote").hidden = false;
      if (url) window.open(url, "_blank", "noopener");
    };
  }

  // ---------- PIN ----------
  function showPin(couple, invalid) {
    renderHero(couple);
    $("#pinNames").innerHTML = nameHtml(couple.couple_name);
    $("#pinError").hidden = !invalid;
    $("#pinGate").hidden = false;
    setTimeout(() => $("#pinInput").focus(), 50);
  }
  $("#pinForm").onsubmit = async (e) => {
    e.preventDefault();
    const pin = $("#pinInput").value.trim(); if (!pin) return;
    const d = await load(pin);
    if (d.requiresPin) return showPin(d.couple, true);
    try { sessionStorage.setItem(`bfk-pin-${slug}`, pin); } catch {}
    $("#pinGate").hidden = true;
    start(d);
  };

  // ---------- boot ----------
  function fail(msg) {
    document.body.classList.remove("is-loading");
    $("#gallery").hidden = true; document.querySelector("main").hidden = true;
    const s = $("#stateMsg"); s.textContent = msg; s.hidden = false;
    $("#coupleNames").textContent = "byfaisalkhan";
  }
  function start(raw) {
    const d = normalise(raw);
    state.data = d; state.preview = d.source === "preview_snapshot";
    renderHero(d.couple, d.hero_url);
    $("#countPhotos").textContent = d.totalPhotos.toLocaleString();
    $("#countFilms").textContent = d.totalFilms;
    renderPills(); resetGrid(); renderFilms(); setupReview(d.couple);
    io.observe($("#sentinel"));
    $("#loadMore").onclick = () => { state.autoUntil = state.rendered + AUTO_LIMIT; renderMore(); };
    document.body.classList.remove("is-loading");
  }
  async function boot() {
    fetch("site-config.json").then((r) => (r.ok ? r.json() : {})).then((c) => (state.config = c || {})).catch(() => {});
    if (!slug) return fail("This gallery link looks incomplete. Please check the link you were sent.");
    let pin = ""; try { pin = sessionStorage.getItem(`bfk-pin-${slug}`) || ""; } catch {}
    try {
      const d = await load(pin);
      if (d.requiresPin) { document.body.classList.remove("is-loading"); return showPin(d.couple, false); }
      if (d.error || !d.couple) return fail(d.error === "Gallery not found" ? "We couldn't find this gallery. Please check the link you were sent." : (d.error || "Something went wrong."));
      start(d);
    } catch (e) { console.error(e); fail("We couldn't load your gallery just now. Please refresh in a moment."); }
  }
  boot();
})();
