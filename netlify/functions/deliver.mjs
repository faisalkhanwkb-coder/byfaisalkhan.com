// GET /api/deliver?slug=<slug>[&pin=<pin>]  (PIN may also be sent as x-delivery-pin)
import couples from "../../deliver/couples.json" with { type: "json" };
import { listDelivery, findCouple, publicCouple, pickHighlights, urls } from "../lib/drive.mjs";

const CACHE = new Map(); // warm-instance cache: folderId -> { at, data }
const TTL = 5 * 60 * 1000;

const json = (body, status = 200, cache = "public, max-age=300, s-maxage=600") =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache, "x-robots-tag": "noindex" },
  });

export async function buildDelivery({ slug, pin = "", env = process.env, localCouples = couples }) {
  if (!slug) return { status: 400, body: { error: "Missing slug" } };
  const c = await findCouple(slug, localCouples, env.DELIVERY_SHEET_CSV_URL);
  if (!c) return { status: 404, body: { error: "Gallery not found" } };
  const needPin = String(c.pin || "").trim();
  if (needPin && String(pin).trim() !== needPin) {
    return {
      status: 401, private: true,
      body: { requiresPin: true, invalidPin: Boolean(pin), couple: publicCouple(c) },
    };
  }
  const key = `${c.drive_folder_id}|${env.GOOGLE_DRIVE_API_KEY ? "api" : "pub"}`;
  let data = CACHE.get(key);
  if (!data || Date.now() - data.at > TTL) {
    data = { at: Date.now(), data: await listDelivery(c.drive_folder_id, { apiKey: env.GOOGLE_DRIVE_API_KEY }) };
    CACHE.set(key, data);
  }
  const d = data.data;
  const firstPhoto = d.photoSections[0]?.items[0]?.id;
  return {
    status: 200, private: Boolean(needPin),
    body: {
      couple: publicCouple(c, firstPhoto),
      hero_url: publicCouple(c, firstPhoto).hero_url,
      drive_folder_url: urls.folder(c.drive_folder_id),
      source: d.source,
      totalPhotos: d.totalPhotos,
      totalFilms: d.totalFilms,
      highlight_ids: pickHighlights(c, d.photoSections),
      photoSections: d.photoSections,
      films: d.films,
      generated_at: new Date(data.at).toISOString(),
    },
  };
}

export default async (req) => {
  const u = new URL(req.url);
  const slug = u.searchParams.get("slug") || "";
  const pin = req.headers.get("x-delivery-pin") || u.searchParams.get("pin") || "";
  try {
    const r = await buildDelivery({ slug, pin });
    return json(r.body, r.status, r.private || r.status !== 200 ? "private, no-store" : undefined);
  } catch (e) {
    console.error("deliver failed", e);
    return json({ error: "Could not load gallery right now. Please try again shortly." }, 502, "no-store");
  }
};
