import { DurableObject } from "cloudflare:workers";

const ROOM_ID = "rhythm-park-2026";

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

export class MapStore extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS pins (
        id TEXT PRIMARY KEY,
        kind TEXT NOT NULL,
        payload TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      )
    `);
  }

  getAllPins() {
    const rows = this.sql
      .exec("SELECT id, kind, payload, created_at, updated_at FROM pins ORDER BY created_at ASC")
      .toArray();
    return rows.map((row) => {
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

  upsertPin(pin) {
    const now = new Date().toISOString();
    const id = String(pin.id || crypto.randomUUID());
    const kind = pin.kind === "note" ? "note" : "kiosk";
    const existing = this.sql
      .exec("SELECT created_at FROM pins WHERE id = ?", id)
      .toArray();
    const createdAt = existing.length > 0 ? existing[0].created_at : (pin.createdAt || now);

    const payloadObj = { ...pin };
    delete payloadObj.id;
    delete payloadObj.kind;
    delete payloadObj.createdAt;
    delete payloadObj.updatedAt;

    this.sql.exec(
      `INSERT INTO pins (id, kind, payload, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         kind = excluded.kind,
         payload = excluded.payload,
         updated_at = excluded.updated_at`,
      id,
      kind,
      JSON.stringify(payloadObj),
      createdAt,
      now
    );

    return {
      ...payloadObj,
      id,
      kind,
      createdAt,
      updatedAt: now,
    };
  }

  deletePin(id) {
    this.sql.exec("DELETE FROM pins WHERE id = ?", String(id));
    return { deleted: true, id };
  }

  replaceAllPins(pins) {
    this.sql.exec("DELETE FROM pins");
    const saved = [];
    for (const p of pins) {
      saved.push(this.upsertPin(p));
    }
    return saved;
  }

  stats() {
    const row = this.sql.exec("SELECT COUNT(*) AS count FROM pins").toArray()[0];
    return { count: row ? Number(row.count) : 0 };
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      const id = env.MAP_STORE.idFromName(ROOM_ID);
      const stub = env.MAP_STORE.get(id);

      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204 });
      }

      if (url.pathname === "/api/health" && request.method === "GET") {
        const stats = await stub.stats();
        return json({
          ok: true,
          storage: "cloudflare-durable-object-sqlite",
          pinCount: stats.count,
          editProtected: Boolean(env.EDIT_PIN),
        });
      }

      if (url.pathname === "/api/auth/verify" && request.method === "POST") {
        return json({ ok: checkEditAuth(request, env), editProtected: Boolean(env.EDIT_PIN) });
      }

      if (url.pathname === "/api/pins" && request.method === "GET") {
        const pins = await stub.getAllPins();
        return json({ ok: true, pins });
      }

      if (!checkEditAuth(request, env)) {
        return json({ ok: false, error: "Invalid or missing edit PIN" }, 401);
      }

      if (url.pathname === "/api/pins" && request.method === "POST") {
        const body = await request.json();
        if (!body || typeof body !== "object") {
          return json({ ok: false, error: "Invalid payload" }, 400);
        }
        const saved = await stub.upsertPin(body);
        return json({ ok: true, pin: saved }, 201);
      }

      if (url.pathname === "/api/pins/bulk" && request.method === "POST") {
        const body = await request.json();
        if (!body || !Array.isArray(body.pins)) {
          return json({ ok: false, error: "Expected { pins: [...] }" }, 400);
        }
        const mode = body.mode === "replace" ? "replace" : "merge";
        if (mode === "replace") {
          const pins = await stub.replaceAllPins(body.pins);
          return json({ ok: true, pins });
        }
        const saved = [];
        for (const p of body.pins) {
          saved.push(await stub.upsertPin(p));
        }
        const pins = await stub.getAllPins();
        return json({ ok: true, pins, updated: saved.length });
      }

      const pinMatch = url.pathname.match(/^\/api\/pins\/([^/]+)$/);
      if (pinMatch) {
        const pinId = decodeURIComponent(pinMatch[1]);
        if (request.method === "PUT" || request.method === "PATCH") {
          const body = await request.json();
          const saved = await stub.upsertPin({ ...body, id: pinId });
          return json({ ok: true, pin: saved });
        }
        if (request.method === "DELETE") {
          const res = await stub.deletePin(pinId);
          return json({ ok: true, ...res });
        }
      }

      return json({ ok: false, error: "Not found" }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
