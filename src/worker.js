const MAP_KEY = "rhythm-park-2026";
const ADMIN_COOKIE_NAME = "rhythm_map_admin";
const TOKEN_TTL_SECONDS = 90 * 86400; // 90 days persistent login
const ALLOWED_KIOSK_STATUSES = new Set(["installed", "pending", "unavailable", "issue"]);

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

function normalizePhone(val) {
  const digits = String(val || "").replace(/\D/g, "");
  if (digits.startsWith("66") && digits.length === 11) {
    return "0" + digits.slice(2);
  }
  return digits;
}

function base64UrlEncode(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlDecode(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function importHmacKey(secret) {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    enc.encode(`24charge-rhythm-park-v1:${secret}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
}

async function createAdminToken(secret) {
  const now = Math.floor(Date.now() / 1000);
  const payload = { role: "admin", iat: now, exp: now + TOKEN_TTL_SECONDS };
  const payloadB64 = base64UrlEncode(new TextEncoder().encode(JSON.stringify(payload)));
  const key = await importHmacKey(secret);
  const sigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payloadB64));
  const sigB64 = base64UrlEncode(new Uint8Array(sigBuf));
  return `${payloadB64}.${sigB64}`;
}

function constantTimeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function verifyAdminToken(token, secret) {
  if (!token || !secret || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  try {
    const key = await importHmacKey(secret);
    const expectedBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payloadB64));
    const expectedBytes = new Uint8Array(expectedBuf);
    const providedBytes = base64UrlDecode(sigB64);
    if (!constantTimeEqual(expectedBytes, providedBytes)) return false;

    const payload = JSON.parse(new TextDecoder().decode(base64UrlDecode(payloadB64)));
    const now = Math.floor(Date.now() / 1000);
    return payload?.role === "admin" && Number(payload?.exp) > now;
  } catch {
    return false;
  }
}

function parseCookies(cookieHeader) {
  const map = new Map();
  if (!cookieHeader) return map;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    map.set(k, v);
  }
  return map;
}

function extractToken(request) {
  const headerToken = request.headers.get("X-Admin-Token");
  if (headerToken) return headerToken.trim();
  const cookies = parseCookies(request.headers.get("Cookie"));
  return cookies.get(ADMIN_COOKIE_NAME) || "";
}

async function getAdminPhone(env) {
  if (env.EDIT_PIN) return normalizePhone(env.EDIT_PIN);
  const row = await env.DB
    .prepare(
      `SELECT personal_phone, company_phone
       FROM users
       WHERE id = '24C007' OR nickname_th = 'ไอเดีย'
       LIMIT 1`
    )
    .first();
  return normalizePhone(row?.personal_phone || row?.company_phone || "");
}

async function isAdminRequest(request, env) {
  const token = extractToken(request);
  if (!token) return false;
  const adminPhone = await getAdminPhone(env);
  const secret = env.AUTH_SECRET || adminPhone;
  if (!secret) return false;
  return verifyAdminToken(token, secret);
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

async function updateKioskFieldAllowlist(db, pinId, body) {
  await ensurePinsTable(db);
  const row = await db
    .prepare(
      `SELECT id, kind, payload, created_at, updated_at
       FROM rhythm_park_pins
       WHERE id = ? AND map_key = ?`
    )
    .bind(String(pinId), MAP_KEY)
    .first();

  if (!row) {
    return { status: 404, error: "Pin not found" };
  }
  if (row.kind !== "kiosk") {
    return { status: 403, error: "อนุญาตให้แก้ไขเฉพาะสถานะและหมายเหตุของหมุดตู้เท่านั้น" };
  }

  const parsed = JSON.parse(row.payload);

  if (body.machineNo !== undefined) {
    parsed.machineNo = String(body.machineNo).trim().slice(0, 80);
  }
  if (body.status !== undefined) {
    const nextStatus = String(body.status).trim();
    if (!ALLOWED_KIOSK_STATUSES.has(nextStatus)) {
      return { status: 400, error: "Invalid kiosk status" };
    }
    parsed.status = nextStatus;
  }
  if (body.notes !== undefined) {
    parsed.notes = String(body.notes).slice(0, 2000);
  }

  const now = new Date().toISOString();
  await db
    .prepare(
      `UPDATE rhythm_park_pins
       SET payload = ?, updated_at = ?
       WHERE id = ? AND map_key = ?`
    )
    .bind(JSON.stringify(parsed), now, String(pinId), MAP_KEY)
    .run();

  return {
    status: 200,
    pin: {
      ...parsed,
      id: row.id,
      kind: row.kind,
      createdAt: row.created_at,
      updatedAt: now,
    },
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
          const [row, isAdmin] = await Promise.all([
            env.DB
              .prepare(`SELECT COUNT(*) AS count FROM rhythm_park_pins WHERE map_key = ?`)
              .bind(MAP_KEY)
              .first(),
            isAdminRequest(request, env),
          ]);
          return json({
            ok: true,
            storage: "cloudflare-d1 (24charge-db)",
            pinCount: row ? Number(row.count) : 0,
            editProtected: true,
            isAdmin,
          });
        }

        if (url.pathname === "/api/auth/verify" && request.method === "POST") {
          let body = {};
          try {
            body = await request.json();
          } catch {
            body = {};
          }
          const inputPhone = normalizePhone(
            body?.phone ?? request.headers.get("X-Edit-Pin") ?? ""
          );
          const adminPhone = await getAdminPhone(env);

          if (!adminPhone || !inputPhone || inputPhone !== adminPhone) {
            return json(
              { ok: false, error: "เบอร์โทรไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง" },
              401
            );
          }

          const token = await createAdminToken(env.AUTH_SECRET || adminPhone);
          return json(
            { ok: true, token },
            200,
            {
              "Set-Cookie": `${ADMIN_COOKIE_NAME}=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${TOKEN_TTL_SECONDS}`,
            }
          );
        }

        if (url.pathname === "/api/auth/logout" && request.method === "POST") {
          return json(
            { ok: true },
            200,
            {
              "Set-Cookie": `${ADMIN_COOKIE_NAME}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`,
            }
          );
        }

        if (url.pathname === "/api/pins" && request.method === "GET") {
          const pins = await getAllPins(env.DB);
          return json({ ok: true, pins });
        }

        const fieldUpdateMatch = url.pathname.match(/^\/api\/pins\/([^/]+)\/field-update$/);
        if (fieldUpdateMatch && request.method === "PATCH") {
          const pinId = decodeURIComponent(fieldUpdateMatch[1]);
          const body = await request.json().catch(() => null);
          if (!body || typeof body !== "object") {
            return json({ ok: false, error: "Invalid payload" }, 400);
          }
          const result = await updateKioskFieldAllowlist(env.DB, pinId, body);
          if (result.error) {
            return json({ ok: false, error: result.error }, result.status);
          }
          return json({ ok: true, pin: result.pin });
        }

        // Everything below requires admin authentication
        if (!(await isAdminRequest(request, env))) {
          return json({ ok: false, error: "ต้องเข้าสู่ระบบเพื่อแก้ไขหมุด" }, 401);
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
