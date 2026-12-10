import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DB_FILE = path.join(ROOT_DIR, '.local-pins.json');
const PORT = Number(process.env.PORT || 8787);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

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
    return sendJson(res, { ok: true, storage: 'local-json-dev', pinCount: pins.length, editProtected: false });
  }

  if (pathname === '/api/auth/verify' && req.method === 'POST') {
    return sendJson(res, { ok: true, editProtected: false });
  }

  if (pathname === '/api/pins' && req.method === 'GET') {
    return sendJson(res, { ok: true, pins: readPins() });
  }

  if (pathname === '/api/machines' && req.method === 'GET') {
    return sendJson(res, { ok: true, machines: [] });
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
