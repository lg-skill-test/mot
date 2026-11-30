// =====================================================================
//  Theory Test على Cloudflare Workers
//  - بيعرض الموقع من فولدر public
//  - وبيحفظ النتايج في KV على المسار /api/results
//  محتاج: KV binding اسمه RESULTS (في wrangler.jsonc)، و Secret اسمه SUPERVISOR_PIN
// =====================================================================

const PREFIX = "att:";

function reply(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

function clean(v, max) {
  return String(v == null ? "" : v).slice(0, max || 120);
}

async function allKeys(kv) {
  const keys = [];
  let cursor;
  do {
    const page = await kv.list({ prefix: PREFIX, cursor: cursor });
    page.keys.forEach(function (k) { keys.push(k.name); });
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  return keys;
}

async function onRequestGet({ env }) {
  return reply({ ok: true, storage: !!env.RESULTS, pinSet: !!env.SUPERVISOR_PIN });
}

async function onRequestPost({ request, env }) {
  const kv = env.RESULTS;
  if (!kv) return reply({ ok: false, error: "no_storage" }, 500);

  let body;
  try { body = await request.json(); } catch (e) { return reply({ ok: false, error: "bad_request" }, 400); }

  // تسليم اختبار: مش محتاج رقم سري
  if (body.action === "submit") {
    const a = body.attempt || {};
    const id = clean(a.id, 60).replace(/[^A-Za-z0-9_-]/g, "");
    if (!id || !Array.isArray(a.answers) || a.answers.length > 200) return reply({ ok: false, error: "bad_request" }, 400);
    const record = {
      id: id,
      name: clean(a.name, 80),
      lang: a.lang === "en" ? "en" : "ar",
      date: clean(a.date, 40),
      answers: a.answers.map(function (x) { return (x === 0 || x === 1 || x === 2 || x === 3) ? x : null; })
    };
    await kv.put(PREFIX + id, JSON.stringify(record));
    return reply({ ok: true });
  }

  // باقي العمليات للمشرف بس
  const pin = env.SUPERVISOR_PIN ? String(env.SUPERVISOR_PIN) : "";
  if (!pin) return reply({ ok: false, error: "no_pin" }, 500);
  if (String(body.pin || "") !== pin) return reply({ ok: false, error: "bad_pin" }, 403);

  if (body.action === "list") {
    const keys = await allKeys(kv);
    const values = await Promise.all(keys.map(function (k) { return kv.get(k, "json"); }));
    const attempts = values.filter(Boolean).sort(function (x, y) { return String(x.date).localeCompare(String(y.date)); });
    return reply({ ok: true, attempts: attempts });
  }

  if (body.action === "delete") {
    const id = clean(body.id, 60).replace(/[^A-Za-z0-9_-]/g, "");
    if (id) await kv.delete(PREFIX + id);
    return reply({ ok: true });
  }

  if (body.action === "clear") {
    const keys = await allKeys(kv);
    await Promise.all(keys.map(function (k) { return kv.delete(k); }));
    return reply({ ok: true });
  }

  return reply({ ok: false, error: "bad_action" }, 400);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/results") {
      if (request.method === "POST") return onRequestPost({ request: request, env: env });
      if (request.method === "GET") return onRequestGet({ env: env });
      return new Response("Method not allowed", { status: 405 });
    }
    return env.ASSETS.fetch(request);
  }
};
