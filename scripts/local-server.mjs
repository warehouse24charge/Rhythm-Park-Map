import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DB_FILE = path.join(ROOT_DIR, '.local-pins.json');
const PORT = Number(process.env.PORT || 8787);
const ALLOWED_KIOSK_STATUSES = new Set(['installed', 'pending', 'unavailable', 'issue']);
const LOCAL_ADMIN_PHONE = (process.env.LOCAL_ADMIN_PHONE || '0800000000').replace(/\D/g, '');
const LOCAL_ADMIN_TOKEN = 'local-dev-admin-token';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function normalizePhone(val) {
  const digits = String(val || '').replace(/\D/g, '');
  if (digits.startsWith('66') && digits.length === 11) return '0' + digits.slice(2);
  return digits;
}

function isLocalAdmin(req) {
  const token = req.headers['x-admin-token'] || '';
  return token === LOCAL_ADMIN_TOKEN;
}

function readPins() {
  if (!fs.existsSync(DB_FILE)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writePins(pins) {
  fs.writeFileSync(DB_FILE, JSON.stringify(pins, null, 2));
}

function sendJson(res, data, status = 200) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (c) => { raw += c; });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
  const pathname = url.pathname;

  if (pathname === '/api/health' && req.method === 'GET') {
    const pins = readPins();
    return sendJson(res, {
      ok: true,
      storage: 'local-json-dev',
      pinCount: pins.length,
      editProtected: true,
      isAdmin: isLocalAdmin(req),
    });
  }

  if (pathname === '/api/auth/verify' && req.method === 'POST') {
    const body = await readBody(req).catch(() => ({}));
    const phone = normalizePhone(body?.phone ?? req.headers['x-edit-pin'] ?? '');
    if (!phone || phone !== LOCAL_ADMIN_PHONE) {
      return sendJson(res, { ok: false, error: 'เบอร์โทรไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง' }, 401);
    }
    return sendJson(res, { ok: true, token: LOCAL_ADMIN_TOKEN });
  }

  if (pathname === '/api/auth/logout' && req.method === 'POST') {
    return sendJson(res, { ok: true });
  }

  if (pathname === '/api/pins' && req.method === 'GET') {
    return sendJson(res, { ok: true, pins: readPins() });
  }

  const fieldMatch = pathname.match(/^\/api\/pins\/([^/]+)\/field-update$/);
  if (fieldMatch && req.method === 'PATCH') {
    const id = decodeURIComponent(fieldMatch[1]);
    const body = await readBody(req).catch(() => null);
    if (!body || typeof body !== 'object') return sendJson(res, { ok: false, error: 'Invalid payload' }, 400);
    const pins = readPins();
    const idx = pins.findIndex((p) => p.id === id);
    if (idx < 0) return sendJson(res, { ok: false, error: 'Pin not found' }, 404);
    if (pins[idx].kind !== 'kiosk') {
      return sendJson(res, { ok: false, error: 'อนุญาตให้แก้ไขเฉพาะสถานะและหมายเหตุของหมุดตู้เท่านั้น' }, 403);
    }
    if (body.machineNo !== undefined) pins[idx].machineNo = String(body.machineNo).trim().slice(0, 80);
    if (body.status !== undefined) {
      const nextStatus = String(body.status).trim();
      if (!ALLOWED_KIOSK_STATUSES.has(nextStatus)) return sendJson(res, { ok: false, error: 'Invalid kiosk status' }, 400);
      pins[idx].status = nextStatus;
    }
    if (body.notes !== undefined) pins[idx].notes = String(body.notes).slice(0, 2000);
    pins[idx].updatedAt = new Date().toISOString();
    writePins(pins);
    return sendJson(res, { ok: true, pin: pins[idx] });
  }

  if (pathname.startsWith('/api/pins') && !isLocalAdmin(req)) {
    return sendJson(res, { ok: false, error: 'ต้องเข้าสู่ระบบเพื่อแก้ไขหมุด' }, 401);
  }

  if (pathname === '/api/pins' && req.method === 'POST') {
    const body = await readBody(req);
    const pins = readPins();
    const now = new Date().toISOString();
    const id = String(body.id || crypto.randomUUID());
    const idx = pins.findIndex((p) => p.id === id);
    const saved = {
      ...body,
      id,
      createdAt: idx >= 0 ? pins[idx].createdAt : (body.createdAt || now),
      updatedAt: now,
    };
    if (idx >= 0) pins[idx] = saved;
    else pins.push(saved);
    writePins(pins);
    return sendJson(res, { ok: true, pin: saved }, 201);
  }

  if (pathname === '/api/pins/bulk' && req.method === 'POST') {
    const body = await readBody(req);
    const incoming = Array.isArray(body.pins) ? body.pins : [];
    const existing = body.mode === 'replace' ? [] : readPins();
    const map = new Map(existing.map((p) => [p.id, p]));
    const now = new Date().toISOString();
    for (const p of incoming) {
      const id = String(p.id || crypto.randomUUID());
      map.set(id, { ...p, id, createdAt: p.createdAt || now, updatedAt: now });
    }
    const pins = Array.from(map.values());
    writePins(pins);
    return sendJson(res, { ok: true, pins });
  }

  const m = pathname.match(/^\/api\/pins\/([^/]+)$/);
  if (m) {
    const id = decodeURIComponent(m[1]);
    const pins = readPins();
    if (req.method === 'PUT' || req.method === 'PATCH') {
      const body = await readBody(req);
      const now = new Date().toISOString();
      const idx = pins.findIndex((p) => p.id === id);
      const saved = { ...body, id, createdAt: idx >= 0 ? pins[idx].createdAt : now, updatedAt: now };
      if (idx >= 0) pins[idx] = saved;
      else pins.push(saved);
      writePins(pins);
      return sendJson(res, { ok: true, pin: saved });
    }
    if (req.method === 'DELETE') {
      writePins(pins.filter((p) => p.id !== id));
      return sendJson(res, { ok: true, deleted: true, id });
    }
  }

  let relPath = decodeURIComponent(pathname === '/' ? '/index.html' : pathname);
  const fullPath = path.resolve(PUBLIC_DIR, '.' + relPath);
  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    return fs.createReadStream(fullPath).pipe(res);
  }
  res.writeHead(404);
  res.end('Not Found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Rhythm Park local dev server running at http://127.0.0.1:${PORT}`);
});
