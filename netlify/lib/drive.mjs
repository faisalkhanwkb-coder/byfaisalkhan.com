// byfaisalkhan — client delivery: Google Drive listing + couple lookup.
// Dual mode: Drive v3 API when GOOGLE_DRIVE_API_KEY is set, otherwise the
// public "embeddedfolderview" page (works for "Anyone with the link" folders).

const FOLDER_MIME = "application/vnd.google-apps.folder";
const VIDEO_EXT = /\.(mp4|mov|m4v|avi|mkv|webm|mts|wmv)$/i;
const IMAGE_EXT = /\.(jpe?g|png|webp|heic|heif|tiff?|gif|bmp)$/i;
const WRAPPER_RE = /^(photos?|pictures?|images?|gallery|stills|edited|final|selects?)$/i;
const FILM_WRAPPER_RE = /^(films?|videos?|movies?|cinema(tics?)?)$/i;
const ROMAN_RE = /^(i{1,3}|iv|v|vi{1,3}|ix|x|xi{1,3})$/i;

export const urls = {
  thumb: (id) => `https://lh3.googleusercontent.com/d/${id}=w800`,
  full: (id) => `https://lh3.googleusercontent.com/d/${id}=w1800`,
  hero: (id) => `https://lh3.googleusercontent.com/d/${id}=w2400`,
  download: (id) => `https://drive.google.com/uc?export=download&id=${id}`,
  embed: (id) => `https://drive.google.com/file/d/${id}/preview`,
  filmThumb: (id) => `https://drive.google.com/thumbnail?id=${id}&sz=w1200`,
  folder: (id) => `https://drive.google.com/drive/folders/${id}`,
};

const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
const byName = (a, b) => collator.compare(a.name, b.name);

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"')
   .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));

export function prettyName(raw) {
  return String(raw)
    .replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim()
    .split(" ")
    .map((w) => (ROMAN_RE.test(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

export function filmTitle(name) {
  return prettyName(String(name).replace(/\.[^.]+$/, ""));
}

function fmtDuration(ms) {
  if (!ms) return "";
  const s = Math.round(+ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}` : `${m}:${String(r).padStart(2, "0")}`;
}

// ---------- Listing: Drive API ----------
async function listApi(folderId, key) {
  const out = [];
  let pageToken = "";
  do {
    const u = new URL("https://www.googleapis.com/drive/v3/files");
    u.searchParams.set("q", `'${folderId}' in parents and trashed = false`);
    u.searchParams.set("fields", "nextPageToken, files(id,name,mimeType,videoMediaMetadata(durationMillis),imageMediaMetadata(width,height))");
    u.searchParams.set("pageSize", "1000");
    u.searchParams.set("supportsAllDrives", "true");
    u.searchParams.set("includeItemsFromAllDrives", "true");
    u.searchParams.set("key", key);
    if (pageToken) u.searchParams.set("pageToken", pageToken);
    const r = await fetch(u);
    if (!r.ok) throw new Error(`Drive API ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const j = await r.json();
    for (const f of j.files || []) {
      out.push({
        id: f.id, name: f.name, mimeType: f.mimeType,
        isFolder: f.mimeType === FOLDER_MIME,
        durationMs: f.videoMediaMetadata?.durationMillis || null,
        w: f.imageMediaMetadata?.width || null, h: f.imageMediaMetadata?.height || null,
      });
    }
    pageToken = j.nextPageToken || "";
  } while (pageToken);
  return out;
}

// ---------- Listing: public embedded folder view ----------
async function listPublic(folderId) {
  const r = await fetch(`https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}`, {
    headers: { "user-agent": "Mozilla/5.0 (byfaisalkhan delivery)", "accept-language": "en" },
  });
  if (!r.ok) throw new Error(`Drive folder ${folderId} not public (HTTP ${r.status})`);
  const html = await r.text();
  const out = [];
  const parts = html.split('<div class="flip-entry" id="entry-').slice(1);
  for (const p of parts) {
    const id = p.slice(0, p.indexOf('"'));
    const isFolder = p.includes("/drive/folders/");
    const name = decode((p.match(/class="flip-entry-title">([^<]*)</) || [])[1] || "");
    const mime = (p.match(/googleusercontent\.com\/\d+\/type\/([^"]+)"/) || [])[1] || "";
    out.push({ id, name, mimeType: isFolder ? FOLDER_MIME : decode(mime), isFolder, durationMs: null });
  }
  return out;
}

async function walk(folderId, lister, path = [], acc = { files: [], folders: [] }, depth = 0) {
  if (depth > 6) return acc;
  const entries = (await lister(folderId)).sort(byName);
  const subs = [];
  for (const e of entries) {
    if (e.isFolder) { acc.folders.push({ id: e.id, path: [...path, e.name] }); subs.push(e); }
    else acc.files.push({ ...e, path, parentId: folderId });
  }
  // keep folder order deterministic: walk in parallel, results keyed by path
  await Promise.all(subs.map((s) => walk(s.id, lister, [...path, s.name], acc, depth + 1)));
  return acc;
}

const isVideo = (f) => /^video\//.test(f.mimeType) || VIDEO_EXT.test(f.name);
const isImage = (f) => /^image\//.test(f.mimeType) || IMAGE_EXT.test(f.name);

export async function listDelivery(rootId, { apiKey } = {}) {
  const source = apiKey ? "drive_api" : "public_folder";
  const lister = apiKey ? (id) => listApi(id, apiKey) : listPublic;
  const { files, folders } = await walk(rootId, lister);
  const folderIdByPath = new Map(folders.map((f) => [f.path.join("/"), f.id]));
  const folderOrder = new Map(
    folders.map((f) => f.path).sort((a, b) => {
      for (let i = 0; i < Math.min(a.length, b.length); i++) {
        const c = collator.compare(a[i], b[i]); if (c) return c;
      }
      return a.length - b.length;
    }).map((p, i) => [p.join("/"), i])
  );

  const sections = new Map();
  const films = [];
  for (const f of files) {
    if (isVideo(f)) {
      films.push({
        id: f.id, name: f.name, title: filmTitle(f.name), duration: fmtDuration(f.durationMs),
        thumb: urls.filmThumb(f.id), embedUrl: urls.embed(f.id), download: urls.download(f.id),
        _order: folderOrder.get(f.path.join("/")) ?? -1,
      });
      continue;
    }
    if (!isImage(f)) continue;
    // strip a redundant top-level "Photos" wrapper, then flatten to max 2 levels
    let segs = [...f.path];
    let stripped = 0;
    if (segs.length && WRAPPER_RE.test(segs[0].trim())) { segs = segs.slice(1); stripped = 1; }
    const keySegs = segs.slice(0, 2);
    const key = keySegs.join("/") || "__root";
    const folderPath = f.path.slice(0, stripped + keySegs.length).join("/");
    if (!sections.has(key)) {
      sections.set(key, {
        name: keySegs.length ? keySegs.map(prettyName).join(" · ") : "Gallery",
        folderId: folderIdByPath.get(folderPath) || rootId,
        _order: keySegs.length ? folderOrder.get(folderPath) ?? 0 : -1,
        items: [],
      });
    }
    const item = { id: f.id, name: f.name, thumb: urls.thumb(f.id), full: urls.full(f.id), download: urls.download(f.id) };
    if (f.w && f.h) { item.w = f.w; item.h = f.h; }
    item._o = folderOrder.get(f.path.join("/")) ?? -1;
    sections.get(key).items.push(item);
  }

  const photoSections = [...sections.values()]
    .sort((a, b) => a._order - b._order)
    .map(({ _order, ...s }) => ({ ...s, count: s.items.length, items: s.items.sort((a, b) => a._o - b._o || byName(a, b)).map(({ _o, ...i }) => i) }));
  films.sort((a, b) => a._order - b._order || byName(a, b));
  films.forEach((f) => delete f._order);
  return {
    source, photoSections, films,
    totalPhotos: photoSections.reduce((n, s) => n + s.count, 0),
    totalFilms: films.length,
  };
}

// ---------- Couples ----------
function parseCsv(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((x) => x.trim()));
  if (!head) return [];
  const keys = head.map((h) => h.trim().toLowerCase().replace(/\s+/g, "_"));
  return body.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] || "").trim()])));
}

export async function findCouple(slug, localCouples, sheetCsvUrl) {
  const norm = (s) => String(s || "").trim().toLowerCase();
  if (sheetCsvUrl) {
    try {
      const r = await fetch(sheetCsvUrl);
      if (r.ok) {
        const hit = parseCsv(await r.text()).find((c) => norm(c.slug) === norm(slug));
        if (hit && hit.drive_folder_id) return hit;
      }
    } catch (e) { console.warn("sheet lookup failed", e.message); }
  }
  return (localCouples || []).find((c) => norm(c.slug) === norm(slug)) || null;
}

export function publicCouple(c, heroFallbackId) {
  const heroId = c.hero_file_id || heroFallbackId || "";
  return {
    slug: c.slug, couple_name: c.couple_name, event_date: c.event_date || "",
    event_type: c.event_type || "", city: c.city || "",
    hero_url: heroId ? urls.hero(heroId) : "",
    hero_position: c.hero_position || "",
    hero_position_mobile: c.hero_position_mobile || "",
    highlight_focus: c.highlight_focus && typeof c.highlight_focus === "object" ? c.highlight_focus : {},
  };
}

// Highlights: explicit ids (array, or comma/space separated string from a Sheet), else ~10 evenly spaced
// photos from the first section. Only ids that exist in the gallery are kept.
export function pickHighlights(c, photoSections, max = 12) {
  const all = new Set(photoSections.flatMap((s) => s.items.map((i) => i.id)));
  let ids = c.highlight_file_ids;
  if (typeof ids === "string") ids = ids.split(/[\s,;]+/);
  ids = (Array.isArray(ids) ? ids : []).map((x) => String(x).trim()).filter((x) => all.has(x));
  ids = [...new Set(ids)].slice(0, max);
  if (ids.length) return ids;
  const first = photoSections[0]?.items || [];
  if (!first.length) return [];
  const n = Math.min(10, first.length);
  return Array.from({ length: n }, (_, k) => first[Math.floor((k * first.length) / n)].id);
}
