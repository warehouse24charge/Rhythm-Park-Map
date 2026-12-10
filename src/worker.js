const MAP_KEY = "rhythm-park-2026";

let tableEnsured = false;

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function checkEditAuth(request, env) {
  if (!env.EDIT_PIN) return true;
  const provided = request.headers.get("X-Edit-Pin") || "";
  return provided === env.EDIT_PIN;
}

async function ensurePinsTable(db) {
  if (tableEnsured) return;
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS rhythm_park_pins (
        id TEXT PRIMARY KEY,
        map_key TEXT NOT NULL DEFAULT 'rhythm-park-2026',
        kind TEXT NOT NULL,
        payload TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      )`
    )
    .run();
  await db
    .prepare(
      `CREATE INDEX IF NOT EXISTS idx_rhythm_park_pins_map_key ON rhythm_park_pins(map_key)`
    )
    .run();
  tableEnsured = true;
}

async function getAllPins(db) {
  await ensurePinsTable(db);
  const { results } = await db
    .prepare(
      `SELECT id, kind, payload, created_at, updated_at
       FROM rhythm_park_pins
       WHERE map_key = ?
       ORDER BY created_at ASC`
    )
    .bind(MAP_KEY)
    .all();

  return (results || []).map((row) => {
    const parsed = JSON.parse(row.payload);
    return {
      ...parsed,
      id: row.id,
      kind: row.kind,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  });
}

async function upsertPin(db, pin) {
  await ensurePinsTable(db);
  const now = new Date().toISOString();
  const id = String(pin.id || crypto.randomUUID());
  const kind = pin.kind === "note" ? "note" : "kiosk";

  const existing = await db
    .prepare(`SELECT created_at FROM rhythm_park_pins WHERE id = ?`)
    .bind(id)
    .first();

  const createdAt = existing?.created_at || pin.createdAt || now;

  const payloadObj = { ...pin };
  delete payloadObj.id;
  delete payloadObj.kind;
  delete payloadObj.createdAt;
  delete payloadObj.updatedAt;

  await db
    .prepare(
      `INSERT INTO rhythm_park_pins (id, map_key, kind, payload, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         kind = excluded.kind,
         payload = excluded.payload,
         updated_at = excluded.updated_at`
    )
    .bind(id, MAP_KEY, kind, JSON.stringify(payloadObj), createdAt, now)
    .run();

  return {
    ...payloadObj,
    id,
    kind,
    createdAt,
    updatedAt: now,
  };
}

async function deletePin(db, id) {
  await ensurePinsTable(db);
  await db
    .prepare(`DELETE FROM rhythm_park_pins WHERE id = ? AND map_key = ?`)
    .bind(String(id), MAP_KEY)
    .run();
  return { deleted: true, id: String(id) };
}

async function replaceAllPins(db, pins) {
  await ensurePinsTable(db);
  await db
    .prepare(`DELETE FROM rhythm_park_pins WHERE map_key = ?`)
    .bind(MAP_KEY)
    .run();

  const saved = [];
  for (const p of pins) {
    saved.push(await upsertPin(db, p));
  }
  return saved;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204 });
      }

      if (!env.DB) {
        return json({ ok: false, error: "D1 database binding DB is not configured" }, 500);
      }

      try {
        if (url.pathname === "/api/health" && request.method === "GET") {
          await ensurePinsTable(env.DB);
          const row = await env.DB
            .prepare(`SELECT COUNT(*) AS count FROM rhythm_park_pins WHERE map_key = ?`)
            .bind(MAP_KEY)
            .first();
          return json({
            ok: true,
            storage: "cloudflare-d1 (24charge-db)",
            pinCount: row ? Number(row.count) : 0,
            editProtected: Boolean(env.EDIT_PIN),
          });
        }

        if (url.pathname === "/api/auth/verify" && request.method === "POST") {
          return json({ ok: checkEditAuth(request, env), editProtected: Boolean(env.EDIT_PIN) });
        }

        if (url.pathname === "/api/pins" && request.method === "GET") {
          const pins = await getAllPins(env.DB);
          return json({ ok: true, pins });
        }

        // Read-only machine serial autocomplete from 24charge-db machine_registry
        if (url.pathname === "/api/machines" && request.method === "GET") {
          if (!checkEditAuth(request, env)) {
            return json({ ok: false, error: "Unauthorized" }, 401);
          }
          const q = (url.searchParams.get("q") || "").trim();
          try {
            let stmt;
            if (q) {
              const like = `%${q}%`;
              stmt = env.DB
                .prepare(
                  `SELECT charging_sn, model_sku, model_name, status
                   FROM machine_registry
                   WHERE charging_sn LIKE ? OR model_name LIKE ? OR model_sku LIKE ?
                   ORDER BY charging_sn ASC
                   LIMIT 30`
                )
                .bind(like, like, like);
            } else {
              stmt = env.DB
                .prepare(
                  `SELECT charging_sn, model_sku, model_name, status
                   FROM machine_registry
                   ORDER BY charging_sn ASC
                   LIMIT 50`
                );
            }
            const { results } = await stmt.all();
            return json({ ok: true, machines: results || [] });
          } catch {
            return json({ ok: true, machines: [] });
          }
        }

        if (!checkEditAuth(request, env)) {
          return json({ ok: false, error: "Invalid or missing edit PIN" }, 401);
        }

        if (url.pathname === "/api/pins" && request.method === "POST") {
          const body = await request.json();
          if (!body || typeof body !== "object") {
            return json({ ok: false, error: "Invalid payload" }, 400);
          }
          const saved = await upsertPin(env.DB, body);
          return json({ ok: true, pin: saved }, 201);
        }

        if (url.pathname === "/api/pins/bulk" && request.method === "POST") {
          const body = await request.json();
          if (!body || !Array.isArray(body.pins)) {
            return json({ ok: false, error: "Expected { pins: [...] }" }, 400);
          }
          const mode = body.mode === "replace" ? "replace" : "merge";
          if (mode === "replace") {
            const pins = await replaceAllPins(env.DB, body.pins);
            return json({ ok: true, pins });
          }
          for (const p of body.pins) {
            await upsertPin(env.DB, p);
          }
          const pins = await getAllPins(env.DB);
          return json({ ok: true, pins });
        }

        const pinMatch = url.pathname.match(/^\/api\/pins\/([^/]+)$/);
        if (pinMatch) {
          const pinId = decodeURIComponent(pinMatch[1]);
          if (request.method === "PUT" || request.method === "PATCH") {
            const body = await request.json();
            const saved = await upsertPin(env.DB, { ...body, id: pinId });
            return json({ ok: true, pin: saved });
          }
          if (request.method === "DELETE") {
            const res = await deletePin(env.DB, pinId);
            return json({ ok: true, ...res });
          }
        }

        return json({ ok: false, error: "Not found" }, 404);
      } catch (err) {
        return json({ ok: false, error: err?.message || "Database error" }, 500);
      }
    }

    return env.ASSETS.fetch(request);
  },
};
