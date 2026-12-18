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
  const ICON_HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5l-1.4-1.3C5.4 14.5 2 11.4 2 7.6 2 4.5 4.4 2.1 7.5 2.1c1.7 0 3.4.8 4.5 2.1 1.1-1.3 2.8-2.1 4.5-2.1 3.1 0 5.5 2.4 5.5 5.5 0 3.8-3.4 6.9-8.6 11.6L12 20.5z"/></svg>';
  const WA_NUMBER = "923308918913";
  const WA_MAX_URL = 1800;
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BATCH = 60;
  const AUTO_LIMIT = 240; // infinite-scroll up to this many, then "Load More" so the review stays reachable

  // ---------- slug ----------
  const qs = new URLSearchParams(location.search);
  const pathSlug = (() => {
    const m = location.pathname.match(/\/deliver\/([^/?#]+)\/?$/);
    return m && !m[1].includes(".") ? decodeURIComponent(m[1]) : "";
  })();
  const slug = (qs.get("slug") || pathSlug || "").trim().toLowerCase();

  const state = { data: null, preview: false, filter: "all", list: [], rendered: 0, cols: 0, blocks: [], lbIndex: 0, films: [], filmIdx: 0, rating: 0, config: {}, favs: new Set(), byId: new Map(), order: new Map(), lbList: [] };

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
    const r = await fetch(`/deliver/preview-data/${encodeURIComponent(slug)}.json`);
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
    const coll = (k) => {
      const c = (d.collections && d.collections[k]) || {};
      const secs = (c.photoSections || []).map((s) => ({ ...s, items: s.items.map((i) => ({ id: i.id, name: i.name, thumb: i.thumb || U.thumb(i.id), full: i.full || U.full(i.id), download: i.download || U.download(i.id), section: s.name, pdf: /\.pdf$/i.test(i.name) })) }));
      secs.forEach((s) => (s.count = s.items.length));
      return { photoSections: secs, total: secs.reduce((n, s) => n + s.count, 0) };
    };
    d.edited = coll("edited"); d.layouts = coll("layouts");
    d.totalPhotos = d.photoSections.reduce((n, s) => n + s.count, 0);
    d.totalFilms = d.films.length;
    state.byId = new Map(); state.order = new Map();
    d.photoSections.flatMap((s) => s.items).forEach((it, i) => { if (!state.byId.has(it.id)) { state.byId.set(it.id, it); state.order.set(it.id, i); } });
    d.edited.photoSections.flatMap((s) => s.items).forEach((it, i) => { if (!state.byId.has(it.id)) { state.byId.set(it.id, it); state.order.set(it.id, 100000 + i); } });
    let hid = Array.isArray(d.highlight_ids) ? d.highlight_ids : [];
    if (!hid.length) { // fallback: ~10 evenly spaced from the first section
      const first = d.photoSections[0]?.items || [], n = Math.min(10, first.length);
      hid = Array.from({ length: n }, (_, k) => first[Math.floor((k * first.length) / n)].id);
    }
    d.highlights = hid.map((id) => state.byId.get(id)).filter(Boolean).slice(0, 12);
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
    const hs = document.documentElement.style;
    if (c.hero_position) hs.setProperty("--hero-pos", c.hero_position);
    if (c.hero_position_mobile) hs.setProperty("--hero-pos-m", c.hero_position_mobile);
    const img = $("#heroImg");
    const src = heroUrl || c.hero_url;
    const heroEl = $(".hero"); if (src) { heroEl.classList.remove("hero--empty"); img.onload = () => img.classList.add("is-ready"); img.onerror = () => heroEl.classList.add("hero--empty"); img.src = src; img.alt = c.couple_name; } else { heroEl.classList.add("hero--empty"); }
  }

  // ---------- favorites (album picks) ----------
  const favKey = () => `bfk_album_picks_${slug}`;
  function loadFavs() { try { const a = JSON.parse(localStorage.getItem(favKey()) || "[]"); state.favs = new Set(Array.isArray(a) ? a.filter((id) => state.byId.has(id)) : []); } catch { state.favs = new Set(); } }
  function saveFavs() { try { localStorage.setItem(favKey(), JSON.stringify([...state.favs])); } catch {} }
  const favItems = () => [...state.favs].map((id) => state.byId.get(id)).filter(Boolean).sort((a, b) => state.order.get(a.id) - state.order.get(b.id));
  let heartUid = 0;
  function makeLiquidHeartSvg(on) {
    const cid = "bfk-lh-" + (++heartUid);
    const d = "M12 20.5l-1.4-1.3C5.4 14.5 2 11.4 2 7.6 2 4.5 4.4 2.1 7.5 2.1c1.7 0 3.4.8 4.5 2.1 1.1-1.3 2.8-2.1 4.5-2.1 3.1 0 5.5 2.4 5.5 5.5 0 3.8-3.4 6.9-8.6 11.6L12 20.5z";
    const wave = "M0 2 Q 6 -1 12 2 T 24 2 T 36 2 T 48 2 L 48 28 L 0 28 Z";
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="${cid}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${cid})"><g class="lh-wave"><path d="${wave}" fill="#D9534F"/></g></g><path class="lh-stroke" d="${d}" fill="none" stroke="${on ? "#DFBA66" : "currentColor"}" stroke-width="1.8"/></svg>`;
  }
  function heartBtn(item, cls = "") {
    const on = state.favs.has(item.id);
    const b = el("button", `heart ${cls}`.trim(), makeLiquidHeartSvg(on));
    b.type = "button"; b.dataset.id = item.id;
    syncHeart(b);
    b.onclick = (e) => { e.stopPropagation(); e.preventDefault(); toggleFav(item.id, b); };
    return b;
  }
  function syncHeart(b) {
    if (!b) return;
    const on = state.favs.has(b.dataset.id);
    b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", on ? "Remove from album" : "Add to album");

    const stroke = b.querySelector(".lh-stroke");
    if (stroke) stroke.setAttribute("stroke", on ? "#DFBA66" : "currentColor");
  }
  const albumLimit = () => { const c = state.data && state.data.couple; const n = Number(c && (c.selectionLimit ?? c.album_limit)); return n > 0 ? n : 0; };
  const albumCount = () => { const n = Number(state.data && state.data.couple && state.data.couple.albums); return n > 0 ? n : 0; };
  const limitText = () => { const lim = albumLimit(), a = albumCount(); return a ? `Your package includes ${a} album${a > 1 ? "s" : ""}, so you can select up to ${lim} photos. Unselect a photo to choose a different one.` : `You can select up to ${lim} photos for your album. Unselect a photo to choose a different one.`; };
  function toggleFav(id, srcBtn) {
    if (!state.byId.has(id)) return;
    if (state.favs.has(id)) state.favs.delete(id);
    else {
      const lim = albumLimit();
      if (lim && state.favs.size >= lim) { toast(limitText()); if (srcBtn) { srcBtn.classList.remove("shake"); void srcBtn.offsetWidth; srcBtn.classList.add("shake"); } return; }
      state.favs.add(id);
    }
    saveFavs();
    document.querySelectorAll(`.heart[data-id="${CSS.escape(id)}"]`).forEach(syncHeart);
    syncHeart($("#lbHeart"));
    if (srcBtn && state.favs.has(id) && !REDUCED) { srcBtn.classList.remove("pop"); void srcBtn.offsetWidth; srcBtn.classList.add("pop"); }
    updateBar(); updateFavPill();
  }
  function albumText(items, long) {
    const c = state.data.couple, ev = [c.event_date, c.event_type].filter(Boolean).join(" · ");
    const counts = {}; items.forEach((i) => (counts[i.name] = (counts[i.name] || 0) + 1));
    const lines = items.map((i, k) => `${k + 1}. ${i.name}${counts[i.name] > 1 ? ` (${i.section})` : ""}`);
    const lim = albumLimit();
    const head = `${items.length}${lim ? ` of ${lim}` : ""}`;
    if (long) return `Hi byfaisalkhan, we've picked ${head} photos for our album: ${c.couple_name} (${ev}). The full list is copied, and we'll paste it below.`;
    return `Hi byfaisalkhan, here is our album selection for ${c.couple_name} (${ev}), ${head} photos:\n\n${lines.join("\n")}`;
  }
  function waLink(items) {
    let url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(albumText(items, false))}`;
    if (url.length <= WA_MAX_URL) return { url, long: false };
    return { url: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(albumText(items, true))}`, long: true };
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch { try { const t = el("textarea"); t.value = text; t.style.cssText = "position:fixed;opacity:0"; document.body.append(t); t.select(); const ok = document.execCommand("copy"); t.remove(); return ok; } catch { return false; } }
  }
  let toastT;
  function toast(msg, undo) {
    const t = $("#toast"); t.innerHTML = ""; t.append(el("span", "", esc(msg)));
    if (undo) { const b = el("button", "", "Undo"); b.onclick = () => { undo(); t.hidden = true; }; t.append(b); }
    t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), undo ? 6000 : 3600);
  }
  function updateBar() {
    const items = favItems(), n = items.length, bar = $("#albumBar"), lim = albumLimit(), a = albumCount();
    const hint = $("#selectionHint");
    if (hint && state.data) {
      const showHint = state.data.totalPhotos > 0 && lim > 0;
      hint.hidden = !showHint;
      if (showHint) {
        $("#selHintText").textContent = a ? `Album selection · ${a} album${a > 1 ? "s" : ""} included (up to ${lim} photos)` : `Album selection · up to ${lim} photos`;
        $("#selHintCount").textContent = `${n} / ${lim}`;
        hint.classList.toggle("is-full", n >= lim);
      }
    }
    bar.hidden = n === 0; document.body.classList.toggle("has-bar", n > 0);
    if (!n) return;
    $("#abCount").textContent = lim ? `${n} / ${lim}` : String(n);
    $("#abLimit").textContent = "";
    const meter = $("#abMeter"); meter.hidden = !lim;
    if (lim) $("#abFill").style.width = `${Math.min(100, (n / lim) * 100)}%`;
    $("#albumBar").classList.toggle("is-full", !!lim && n >= lim);
  }

  // ---------- send selection (static: WhatsApp + copy fallback) ----------
  function plainList(items) {
    const c = state.data.couple, ev = [c.event_date, c.event_type].filter(Boolean).join(" · "), lim = albumLimit();
    const counts = {}; items.forEach((i) => (counts[i.name] = (counts[i.name] || 0) + 1));
    return `Album selection for ${c.couple_name} (${ev}), ${items.length}${lim ? ` of ${lim}` : ""} photos:\n` + items.map((i, k) => `${k + 1}. ${i.name}${counts[i.name] > 1 ? ` (${i.section})` : ""}`).join("\n");
  }
  function openSend() {
    const items = favItems(); if (!items.length) return;
    const lim = albumLimit(), { url, long } = waLink(items);
    $("#sendCount").textContent = lim ? `${items.length} / ${lim}` : String(items.length);
    $("#sendLimit").textContent = "";
    $("#sendIntro").textContent = long
      ? "Tap Send on WhatsApp to open a chat with byfaisalkhan. The list is long, so it is copied automatically and you can paste it into the chat."
      : "Tap Send on WhatsApp to open a chat with byfaisalkhan with your list ready to send. You can also copy the list and share it another way.";
    const ol = $("#sendList"); ol.innerHTML = "";
    items.forEach((i) => ol.append(el("li", "", esc(i.name) + (i.section ? ` <span>${esc(i.section)}</span>` : ""))));
    const wa = $("#sendWa"); wa.href = url;
    wa.onclick = async () => { if (long) { const ok = await copyText(plainList(items)); $("#sendNote").textContent = ok ? "Full list copied. Paste it into the WhatsApp chat." : "Please use Copy list, then paste it into the WhatsApp chat."; } };
    $("#sendCopy").onclick = async () => { const ok = await copyText(plainList(items)); $("#sendNote").textContent = ok ? "List copied to clipboard." : "Couldn't copy. Please try again."; };
    $("#sendNote").textContent = "";
    $("#toast").hidden = true; clearTimeout(toastT);
    openModal($("#sendModal"));
  }
  function updateFavPill() {
    const n = state.favs.size;
    if (state.filter === "fav" && n === 0) { state.filter = "all"; renderPills(); resetGrid(); return; }
    const had = !!$(".pill--fav"), want = n > 0;
    if (had !== want) { const sl = $("#pills").scrollLeft; renderPills(); $("#pills").scrollLeft = sl; }
    else if (had) { const p = $(".pill--fav span"); p.textContent = n.toLocaleString(); }
  }
  $("#abView").onclick = () => { state.filter = "fav"; renderPills(); resetGrid(); const nav = $("#gallery"); scrollTo({ top: nav.offsetTop - 0, behavior: REDUCED ? "auto" : "smooth" }); };
  $("#abClear").onclick = () => {
    const prev = [...state.favs]; if (!prev.length) return;
    state.favs.clear(); saveFavs();
    document.querySelectorAll(".heart").forEach(syncHeart);
    updateBar(); updateFavPill();
    toast("Album selection cleared", () => { state.favs = new Set(prev); saveFavs(); document.querySelectorAll(".heart").forEach(syncHeart); updateBar(); updateFavPill(); });
  };
  $("#abCopy").onclick = async () => {
    const items = favItems(); if (!items.length) return;
    const ok = await copyText(plainList(items));
    toast(ok ? `List of ${items.length} photos copied to clipboard` : "Couldn't copy. Please try again.");
  };
  $("#abSend").onclick = () => openSend();

  // ---------- reveal ----------
  const rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); rio.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  function reveal(node, delay = 0) { if (delay) node.style.setProperty("--d", `${delay}s`); node.classList.add("reveal"); if (REDUCED) node.classList.add("is-in"); else rio.observe(node); }

  // ---------- highlights ----------
  function renderHighlights() {
    const d = state.data, sec = $("#highlights"), wrap = $("#bento");
    wrap.innerHTML = "";
    if (d.highlights.length < 3) { sec.hidden = true; return; }
    d.highlights.forEach((item, i) => {
      const t = el("div", "bi");
      const img = new Image(); img.alt = item.name; img.decoding = "async";
      img.src = `https://lh3.googleusercontent.com/d/${item.id}=w${i === 0 ? 1400 : 1000}`;
      img.style.objectPosition = (d.couple.highlight_focus || {})[item.id] || "center 30%";
      img.onload = () => t.classList.add("is-loaded"); if (img.complete && img.naturalWidth) t.classList.add("is-loaded");
      img.onerror = () => { if (!img.dataset.r) { img.dataset.r = 1; img.src = item.thumb; } };
      t.append(img, el("span", "bi__num", String(i + 1).padStart(2, "0")), heartBtn(item));
      t.onclick = () => openLightbox(i, d.highlights);
      wrap.append(t);
      reveal(t, Math.min(i, 5) * 0.08);
    });
    sec.hidden = state.filter !== "all" || state.tab !== "photos";
  }

  // ---------- photos ----------
  const colCount = () => (innerWidth < 768 ? 2 : innerWidth < 1200 ? 3 : 4);
  state.tab = "photos"; state.editedFilter = "all";
  function renderPills() {
    const d = state.data, wrap = $("#pills");
    wrap.innerHTML = "";
    const mk = (key, label, count) => {
      const b = el("button", "pill" + (state.filter === key ? " is-active" : ""), `${esc(label)}<span>${count.toLocaleString()}</span>`);
      b.onclick = (ev) => {
        if (state.filter === key) return;
        const tints = ["#C9A24B", "#2F2B27", "#A8742F", "#4E4038"];
        const tint = key === "all" ? "#C9A24B" : tints[(Number(key) + 1) % tints.length] || "#A8742F";
        deliverSplash(ev, b, tint, () => {
          state.filter = key; renderPills(); resetGrid();
          staggerDeliverTiles("#masonry .tile");
        });
      };
      wrap.append(b);
    };
    mk("all", "All", d.totalPhotos);
    d.photoSections.forEach((s, i) => mk(String(i), s.name, s.count));
    if (state.favs.size) {
      const b = el("button", "pill pill--fav" + (state.filter === "fav" ? " is-active" : ""), `${ICON_HEART}Favorites<span>${state.favs.size.toLocaleString()}</span>`);
      b.onclick = () => { state.filter = "fav"; renderPills(); resetGrid(); };
      wrap.append(b);
    }
  }
  function renderEditedPills() {
    const secs = state.data.edited.photoSections, wrap = $("#editedPills");
    wrap.innerHTML = ""; wrap.hidden = secs.length < 2;
    if (secs.length < 2) return;
    const mk = (key, label, count) => { const b = el("button", "pill" + (state.editedFilter === key ? " is-active" : ""), `${esc(label)}<span>${count.toLocaleString()}</span>`); b.onclick = () => { state.editedFilter = key; renderEditedPills(); renderEdited(); }; wrap.append(b); };
    mk("all", "All", state.data.edited.total);
    secs.forEach((s, i) => mk(String(i), s.name, s.count));
  }
  function fillMasonry(host, sections, withHearts) {
    host.innerHTML = ""; host.style.display = "block";
    const cols = colCount();
    sections.forEach((sec) => {
      const block = el("div", "block");
      if (sections.length > 1 || sec.name !== "Gallery") block.append(el("div", "section-title", `<h3>${esc(sec.name)}</h3><span class="label">${sec.count.toLocaleString()} photos</span>`));
      const grid = el("div", "masonry");
      const cs = Array.from({ length: cols }, () => grid.appendChild(el("div", "col")));
      block.append(grid); host.append(block);
      sec.items.forEach((item) => {
        const t = el("div", "tile");
        const img = new Image(); img.loading = "lazy"; img.decoding = "async"; img.alt = item.name;
        img.onload = () => t.classList.add("is-loaded");
        img.onerror = () => { if (!img.dataset.retry) { img.dataset.retry = 1; img.src = U.filmThumb(item.id).replace("w1200", "w800"); } else { t.classList.add("is-error"); t.dataset.name = item.name; } };
        img.src = item.thumb;
        const dl = el("a", "tile__dl", ICON_DL); dl.href = item.download; dl.target = "_blank"; dl.rel = "noopener"; dl.title = "Download"; dl.onclick = (e) => e.stopPropagation();
        t.append(img); if (withHearts) t.append(heartBtn(item)); t.append(dl);
        t.onclick = () => openLightbox(sec.items.indexOf(item), sec.items);
        let best = cs[0]; for (const c of cs) if (c.offsetHeight < best.offsetHeight - 1) best = c;
        best.append(t);
      });
    });
  }
  function renderEdited() {
    const e = state.data.edited, host = $("#editedGrid");
    $("#editedEmpty").hidden = e.total > 0; $("#editedHead").hidden = e.total === 0;
    if (!e.total) { host.innerHTML = ""; $("#editedPills").hidden = true; return; }
    const secs = state.editedFilter === "all" ? e.photoSections : [e.photoSections[+state.editedFilter]];
    fillMasonry(host, secs, true);
  }
  function renderLayouts() {
    const L = state.data.layouts, host = $("#layoutsGrid");
    host.innerHTML = "";
    $("#layoutsEmpty").hidden = L.total > 0; $("#layoutsHead").hidden = L.total === 0;
    const flat = L.photoSections.flatMap((s) => s.items);
    L.photoSections.forEach((sec) => {
      if (L.photoSections.length > 1) host.append(el("div", "section-title", `<h3>${esc(sec.name)}</h3><span class="label">${sec.count.toLocaleString()} ${sec.count === 1 ? "page" : "pages"}</span>`));
      const grid = el("div", "layouts__grid");
      sec.items.forEach((item) => {
        const f = el("figure", "spread");
        if (item.pdf) {
          const a = el("a", "spread__pdf", `<span class="label">PDF</span><b>${esc(item.name)}</b><span class="muted">Open layout</span>`);
          a.href = `https://drive.google.com/file/d/${item.id}/view`; a.target = "_blank"; a.rel = "noopener"; f.append(a);
        } else {
          const img = new Image(); img.loading = "lazy"; img.decoding = "async"; img.alt = item.name;
          img.onload = () => f.classList.add("is-loaded"); img.src = `https://lh3.googleusercontent.com/d/${item.id}=w1800`;
          f.append(img); f.tabIndex = 0; f.setAttribute("role", "button");
          f.onclick = () => openLightbox(flat.indexOf(item), flat);
        }
        f.append(el("figcaption", "", esc(item.name.replace(/\.[^.]+$/, ""))));
        grid.append(f);
      });
      host.append(grid);
    });
  }

  function resetGrid() {
    const d = state.data;
    state.list = state.filter === "all" ? d.photoSections.flatMap((s) => s.items)
      : state.filter === "fav" ? favItems() : d.photoSections[+state.filter].items;
    const hs = $("#highlights"); if (hs && d.highlights.length >= 3) hs.hidden = state.filter !== "all" || state.tab !== "photos";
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
    t.append(img, heartBtn(item), dl);
    t.onclick = () => openLightbox(index);
    return t;
  }
  function renderMore() {
    const end = Math.min(state.rendered + BATCH, state.list.length);
    const counts = Object.fromEntries(state.data.photoSections.map((s) => [s.name, s.count]));
    for (let i = state.rendered; i < end; i++) {
      const item = state.list[i];
      let b = state.blocks[state.blocks.length - 1];
      const title = state.filter === "all" ? item.section : state.filter === "fav" ? "Your Album Picks" : null;
      if (!b || (state.filter === "all" && b.section !== item.section)) b = newBlock(title, state.filter === "fav" ? state.list.length : counts[item.section] || 0);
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
      if (!state.data) return;
      if (colCount() !== state.cols) renderEdited();
      if (colCount() === state.cols) return;
      const keep = state.rendered; state.cols = colCount(); state.rendered = 0; state.blocks = []; $("#masonry").innerHTML = "";
      while (state.rendered < keep) renderMore();
    }, 200);
  });

  // ---------- lightbox ----------
  const lb = $("#lightbox"), lbImg = $("#lbImg"), stage = $(".lb__stage"); let lbToken = 0;
  function showLb(i) {
    const L = state.lbList, n = L.length; if (!n) return;
    state.lbIndex = (i + n) % n;
    const it = L[state.lbIndex];
    $("#lbHeart").dataset.id = it.id; syncHeart($("#lbHeart"));
    /* Show the already-cached grid thumbnail instantly so the darkroom never shows a blank/washed frame,
       then swap in the full-resolution photo once it has decoded. */
    const token = ++lbToken;
    const done = () => { stage.classList.remove("loading"); lbImg.classList.remove("is-loading"); };
    lbImg.onload = done; lbImg.onerror = done;
    lbImg.classList.remove("is-loading"); stage.classList.remove("loading");
    lbImg.src = it.thumb || U.thumb(it.id); lbImg.alt = it.name;
    if (it.full && it.full !== lbImg.src) {
      const hi = new Image();
      hi.onload = () => { if (token === lbToken && !lb.hidden) { lbImg.onload = null; lbImg.src = it.full; } };
      hi.src = it.full;
    }
    $("#lbCount").textContent = `${(state.lbIndex + 1).toLocaleString()} / ${n.toLocaleString()}`;
    $("#lbName").textContent = it.name;
    $("#lbSection").textContent = it.section;
    $("#lbDownload").href = it.download;
    [1, -1].forEach((k) => { const p = L[(state.lbIndex + k + n) % n]; if (p) new Image().src = p.full; });
  }
  function openLightbox(i, list) { state.lbList = list || state.list; lb.hidden = false; document.body.style.overflow = "hidden"; showLb(i); }
  function closeLightbox() { lb.hidden = true; document.body.style.overflow = ""; lbImg.removeAttribute("src"); }
  $("#lbPrev").onclick = () => showLb(state.lbIndex - 1);
  $("#lbNext").onclick = () => showLb(state.lbIndex + 1);
  $("#lbClose").onclick = closeLightbox;
  $("#lbHeart").innerHTML = ICON_HEART;
  $("#lbHeart").onclick = () => { const id = $("#lbHeart").dataset.id; if (id) toggleFav(id, $("#lbHeart")); };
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
      else if (e.key === "f" || e.key === "F") $("#lbHeart").click();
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
    state.tab = name;
    $("#panel-photos").hidden = name !== "photos";
    $("#panel-edited").hidden = name !== "edited";
    $("#panel-layouts").hidden = name !== "layouts";
    $("#panel-films").hidden = name !== "films";
    const hs = $("#highlights"); if (hs && state.data && state.data.highlights.length >= 3) hs.hidden = state.filter !== "all" || name !== "photos";
    const nav = $("#gallery");
    if (nav.getBoundingClientRect().top < 0) scrollTo({ top: nav.offsetTop, behavior: "smooth" });
  }
  const TAB_TINTS = { photos: "#C9A24B", edited: "#A8742F", layouts: "#2F2B27", films: "#4E4038" };
  let deliverSplashTimers = [];
  let deliverSplashHost = null;
  function deliverSplash(ev, elRef, tint, applyFn) {
    /* BFK 18 Dec 2026: no full-screen blink/flash/paint-splash on taps — switch instantly, no overlay. */
    if (applyFn) applyFn();
    return;
    if (REDUCED) { if (applyFn) applyFn(); return; }
    while (deliverSplashTimers.length) clearTimeout(deliverSplashTimers.pop());
    if (deliverSplashHost && deliverSplashHost.parentNode) deliverSplashHost.parentNode.removeChild(deliverSplashHost);
    let x = innerWidth / 2, y = innerHeight / 2;
    if (ev && typeof ev.clientX === "number" && (ev.clientX !== 0 || ev.clientY !== 0)) { x = ev.clientX; y = ev.clientY; }
    else if (elRef && elRef.getBoundingClientRect) { const r = elRef.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 48;
    const total = 440, inMs = 185, holdMs = 65, outMs = total - inMs - holdMs;
    const host = document.createElement("div");
    host.className = "bfk-deliver-splash"; host.setAttribute("aria-hidden", "true");
    const cur = document.createElement("div");
    cur.className = "bfk-deliver-splash__curtain";
    cur.style.background = tint || "#C9A24B";
    cur.style.clipPath = `circle(0px at ${x}px ${y}px)`;
    cur.style.transition = `clip-path ${inMs}ms cubic-bezier(0.65, 0, 0.35, 1)`;
    const sheen = document.createElement("div"); sheen.className = "bfk-deliver-splash__sheen";
    cur.appendChild(sheen); host.appendChild(cur); document.body.appendChild(host);
    deliverSplashHost = host;
    requestAnimationFrame(() => requestAnimationFrame(() => { cur.style.clipPath = `circle(${rad}px at ${x}px ${y}px)`; }));
    deliverSplashTimers.push(setTimeout(() => { if (applyFn) applyFn(); }, inMs + Math.round(holdMs * 0.5)));
    deliverSplashTimers.push(setTimeout(() => {
      cur.style.transition = `clip-path ${outMs}ms cubic-bezier(0.7, 0, 0.3, 1)`;
      cur.style.clipPath = `circle(0px at ${x}px ${y}px)`;
    }, inMs + holdMs));
    deliverSplashTimers.push(setTimeout(() => {
      if (host && host.parentNode) host.parentNode.removeChild(host);
      if (deliverSplashHost === host) deliverSplashHost = null;
    }, total + 70));
  }
  function staggerDeliverTiles(sel) {
    if (REDUCED) return;
    document.querySelectorAll(sel).forEach((t, i) => {
      t.setAttribute("data-atelier-obs", "1");
      t.classList.remove("atelier-reveal-pending");
      t.classList.add("atelier-reveal-in");
      if (i > 15) return;
      t.classList.remove("bfk-deliver-stagger");
      void t.offsetWidth;
      t.style.animationDelay = `${i * 38}ms`;
      t.classList.add("bfk-deliver-stagger");
    });
  }
  document.querySelectorAll(".tab").forEach((t) => (t.onclick = (ev) => {
    const name = t.dataset.tab;
    if (state.tab === name) return;
    deliverSplash(ev, t, TAB_TINTS[name] || "#C9A24B", () => {
      switchTab(name);
      staggerDeliverTiles(`#panel-${name} .tile, #panel-${name} .bi`);
    });
  }));
  if (!document.querySelector(".bfk-deliver-progress")) {
    const pWrap = document.createElement("div"); pWrap.className = "bfk-deliver-progress"; pWrap.setAttribute("aria-hidden", "true");
    const pBar = document.createElement("div"); pBar.className = "bfk-deliver-progress__bar"; pWrap.appendChild(pBar);
    document.body.appendChild(pWrap);
    const syncP = () => {
      const m = Math.max(document.documentElement.scrollHeight - innerHeight, 1);
      pBar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / m)).toFixed(4)})`;
    };
    syncP(); addEventListener("scroll", syncP, { passive: true }); addEventListener("resize", syncP, { passive: true });
  }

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
    $("#countPhotos").textContent = d.totalPhotos ? d.totalPhotos.toLocaleString() : "";
    const noPhotos = d.totalPhotos === 0;
    $("#photosEmpty").hidden = !noPhotos;
    $("#fullHead").hidden = noPhotos;
    $("#pills").hidden = noPhotos;
    $("#downloadAll").hidden = noPhotos && d.totalFilms === 0;
    $("#countFilms").textContent = d.totalFilms;
    $("#countEdited").textContent = d.edited.total ? d.edited.total.toLocaleString() : "";
    $("#countLayouts").textContent = d.layouts.total ? d.layouts.total.toLocaleString() : "";
    loadFavs(); updateBar();
    renderPills(); resetGrid(); renderHighlights(); renderEditedPills(); renderEdited(); renderLayouts(); renderFilms(); setupReview(d.couple);
    reveal($("#fullHead")); reveal($(".hl__head")); reveal($("#reviewCard"));
    io.observe($("#sentinel"));
    $("#loadMore").onclick = () => { state.autoUntil = state.rendered + AUTO_LIMIT; renderMore(); };
    document.body.classList.remove("is-loading");
  }
  async function boot() {
    fetch("/deliver/site-config.json").then((r) => (r.ok ? r.json() : {})).then((c) => (state.config = c || {})).catch(() => {});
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

/* === ATELIER v3 MOTION === */
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setupTabGlide() {
    var tabsWrap = document.querySelector('.tabs');
    if (!tabsWrap) return;
    var glide = tabsWrap.querySelector('.tab-glide');
    if (!glide) {
      glide = document.createElement('span');
      glide.className = 'tab-glide';
      glide.setAttribute('aria-hidden', 'true');
      tabsWrap.insertBefore(glide, tabsWrap.firstChild);
    }
    function sync() {
      var active = tabsWrap.querySelector('.tab.is-active');
      if (!active || active.offsetParent === null) { glide.style.opacity = '0'; return; }
      glide.style.opacity = '1';
      glide.style.width = active.offsetWidth + 'px';
      glide.style.transform = 'translateX(' + active.offsetLeft + 'px)';
    }
    tabsWrap.addEventListener('click', function () { setTimeout(sync, 20); });
    window.addEventListener('resize', sync);
    window.addEventListener('load', sync);
    setTimeout(sync, 80);
    setTimeout(sync, 350);
  }

  function setupStickySubnav() {
    var nav = document.querySelector('.subnav');
    if (!nav) return;
    function onScroll() {
      var r = nav.getBoundingClientRect();
      nav.classList.toggle('is-stuck', r.top <= 4);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function setupBelowFoldTiles() {
    if (reduced || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (ent) {
        if (ent.isIntersecting) {
          ent.target.classList.remove('atelier-reveal-pending');
          ent.target.classList.add('atelier-reveal-in');
          io.unobserve(ent.target);
        }
      });
    }, { rootMargin: '80px 0px', threshold: 0.01 });

    function observeTiles() {
      var vh = window.innerHeight || 800;
      document.querySelectorAll('.tile:not([data-atelier-obs])').forEach(function (t, i) {
        t.setAttribute('data-atelier-obs', '1');
        var r = t.getBoundingClientRect();
        if (r.top > vh * 1.15) {
          t.classList.add('atelier-reveal-pending');
          t.style.transitionDelay = ((i % 4) * 45) + 'ms';
          io.observe(t);
        }
      });
    }
    var mo = new MutationObserver(observeTiles);
    var main = document.querySelector('main');
    if (main) mo.observe(main, { childList: true, subtree: true });
    setTimeout(observeTiles, 200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setupTabGlide(); setupStickySubnav(); setupBelowFoldTiles();
    });
  } else {
    setupTabGlide(); setupStickySubnav(); setupBelowFoldTiles();
  }
})();
