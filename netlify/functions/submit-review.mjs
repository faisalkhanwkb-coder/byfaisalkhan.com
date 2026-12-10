// POST /api/submit-review  { slug, couple_name, event_label, rating, review_text }
// Forwards to REVIEWS_WEBHOOK_URL (e.g. a Google Apps Script → Sheet) when set.
// The page also posts to Netlify Forms ("client-reviews"), so nothing is lost without a webhook.
const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export default async (req) => {
  if (req.method !== "POST") return json({ ok: false, error: "POST only" }, 405);
  let body;
  try { body = await req.json(); } catch { return json({ ok: false, error: "Invalid JSON" }, 400); }
  const clean = (v, n) => String(v ?? "").trim().slice(0, n);
  const review = {
    slug: clean(body.slug, 80),
    couple_name: clean(body.couple_name, 120),
    event_label: clean(body.event_label, 160),
    rating: Math.max(1, Math.min(5, parseInt(body.rating, 10) || 0)),
    review_text: clean(body.review_text, 3000),
    submitted_at: new Date().toISOString(),
    source: "deliver-page",
  };
  if (!review.slug || !body.rating || !review.review_text) return json({ ok: false, error: "Rating and review are required" }, 400);
  let forwarded = false;
  const hook = process.env.REVIEWS_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(review) });
      forwarded = r.ok;
      if (!r.ok) console.error("review webhook", r.status);
    } catch (e) { console.error("review webhook failed", e.message); }
  }
  console.log("client review", JSON.stringify(review));
  return json({ ok: true, forwarded });
};
