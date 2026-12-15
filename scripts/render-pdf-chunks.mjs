import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PDFJS_DIR = path.join(ROOT_DIR, 'node_modules', 'pdfjs-dist');
const CHUNKS_DIR = path.join(ROOT_DIR, '.build-chunks');
const SEARCH_OUT = path.join(ROOT_DIR, 'public', 'data', 'map-search.json');

function resolvePdfPath() {
  const cliArg = process.argv[2];
  if (cliArg) {
    const resolved = path.resolve(ROOT_DIR, cliArg);
    if (!fs.existsSync(resolved)) {
      throw new Error(`PDF file not found: ${resolved}`);
    }
    return resolved;
  }
  const candidates = fs
    .readdirSync(ROOT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.pdf'))
    .map((entry) => {
      const fullPath = path.join(ROOT_DIR, entry.name);
      return { fullPath, mtimeMs: fs.statSync(fullPath).mtimeMs };
    })
    .sort((a, b) => b.mtimeMs - a.mtimeMs);
  if (candidates.length === 0) {
    throw new Error(`No PDF file found in ${ROOT_DIR}`);
  }
  return candidates[0].fullPath;
}

const PDF_PATH = resolvePdfPath();
console.log('Selected PDF:', path.basename(PDF_PATH));

const TARGET_WIDTH = 16384;
const COLS = 2;
const ROWS = 2;

const CHROME_CANDIDATES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
];

function findBrowser() {
  for (const p of CHROME_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not find Chrome or Edge binary');
}

function groupTextItems(items, viewport) {
  // Convert PDF text items to pixel coordinates at TARGET_WIDTH scale
  const entries = [];
  for (const item of items) {
    const text = (item.str || '').trim();
    if (!text) continue;
    // pdfjs transform: [a, b, c, d, tx, ty] -> transform to viewport coordinates
    const tx = item.transform[4];
    const ty = item.transform[5];
    const [vx, vy] = viewport.convertToViewportPoint(tx, ty);
    const fontH = Math.hypot(item.transform[2], item.transform[3]) * viewport.scale;
    entries.push({
      text,
      x: Math.round(vx),
      y: Math.round(vy),
      w: Math.round(item.width * viewport.scale),
      h: Math.round(fontH),
    });
  }

  // Merge nearby horizontal/vertical fragments belonging to same label block
  // Also preserve distinct meaningful lines >= 2 chars
  const cleaned = [];
  const seen = new Set();
  for (const e of entries) {
    if (e.text.length < 2) continue;
    if (/^[\d.,\-+()\[\]/:;]+$/.test(e.text) && e.text.length < 3) continue;
    // Deduplicate identical labels within 80px
    const bucketKey = `${e.text.toUpperCase()}@${Math.round(e.x / 120)},${Math.round(e.y / 120)}`;
    if (seen.has(bucketKey)) continue;
    seen.add(bucketKey);
    cleaned.push({
      label: e.text,
      x: e.x,
      y: e.y,
    });
  }
  return cleaned;
}

async function main() {
  fs.mkdirSync(CHUNKS_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(SEARCH_OUT), { recursive: true });

  let currentChunkTarget = null;

  const server = http.createServer((req, res) => {
    const url = req.url.split('?')[0];
    if (url === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<!DOCTYPE html><html><body style="margin:0;background:#fff"><canvas id="c"></canvas>
<script type="module">
import * as pdfjsLib from '/pdfjs/build/pdf.mjs';
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdfjs/build/pdf.worker.mjs';

let pdfPage = null;
let fullVp = null;

window.initPdf = async (targetWidth) => {
  const doc = await pdfjsLib.getDocument({
    url: '/map.pdf',
    cMapUrl: '/pdfjs/cmaps/',
    cMapPacked: true,
    standardFontDataUrl: '/pdfjs/standard_fonts/'
  }).promise;
  pdfPage = await doc.getPage(1);
  const baseVp = pdfPage.getViewport({ scale: 1 });
  const scale = targetWidth / baseVp.width;
  fullVp = pdfPage.getViewport({ scale });
  return {
    baseW: baseVp.width,
    baseH: baseVp.height,
    fullW: Math.round(fullVp.width),
    fullH: Math.round(fullVp.height),
    scale
  };
};

window.renderAndUploadChunk = async (cx, cy, cw, ch, name) => {
  const canvas = document.getElementById('c');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d', { alpha: false });
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, cw, ch);
  await pdfPage.render({
    canvasContext: ctx,
    viewport: fullVp,
    transform: [1, 0, 0, 1, -cx, -cy]
  }).promise;
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  const resp = await fetch('/upload?name=' + encodeURIComponent(name), {
    method: 'POST',
    body: blob
  });
  if (!resp.ok) throw new Error('Upload failed: ' + resp.status);
  return { name, bytes: blob.size };
};

window.__ready = true;
</script></body></html>`);
      return;
    }

    if (url === '/upload' && req.method === 'POST') {
      const qs = new URL(req.url, 'http://127.0.0.1').searchParams;
      const name = path.basename(qs.get('name') || 'chunk.png');
      const outPath = path.join(CHUNKS_DIR, name);
      const ws = fs.createWriteStream(outPath);
      req.pipe(ws);
      ws.on('finish', () => {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, path: outPath }));
      });
      return;
    }

    if (url === '/map.pdf') {
      res.writeHead(200, { 'Content-Type': 'application/pdf' });
      fs.createReadStream(PDF_PATH).pipe(res);
      return;
    }

    if (url.startsWith('/pdfjs/')) {
      const rel = url.slice('/pdfjs/'.length);
      const fp = path.join(PDFJS_DIR, rel);
      if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
        const ext = path.extname(fp);
        const mime = ext === '.mjs' || ext === '.js' ? 'application/javascript' : 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': mime });
        fs.createReadStream(fp).pipe(res);
        return;
      }
    }

    res.writeHead(404);
    res.end('Not found');
  });

  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;

  const browser = await puppeteer.launch({
    executablePath: findBrowser(),
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-sandbox', '--js-flags=--max-old-space-size=4096']
  });

  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(300000);
    await page.goto(`http://127.0.0.1:${port}/`);
    await page.waitForFunction(() => window.__ready === true);

    console.log('Loading PDF and extracting text coordinates...');
    const t0 = Date.now();
    const info = await page.evaluate((w) => window.initPdf(w), TARGET_WIDTH);
    console.log(`PDF ready in ${Date.now() - t0}ms -> ${info.fullW}x${info.fullH}px (scale=${info.scale.toFixed(4)})`);

    // Build viewport helper in Node to extract search index
    const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
    const data = new Uint8Array(fs.readFileSync(PDF_PATH));
    const nodeDoc = await pdfjsLib.getDocument({ data, verbosity: 0 }).promise;
    const nodePage = await nodeDoc.getPage(1);
    const nodeVp = nodePage.getViewport({ scale: info.scale });
    const nodeTxt = await nodePage.getTextContent();
    const searchItems = groupTextItems(nodeTxt.items, nodeVp);
    fs.writeFileSync(SEARCH_OUT, JSON.stringify({
      width: info.fullW,
      height: info.fullH,
      items: searchItems
    }));
    console.log(`Saved ${searchItems.length} searchable labels to ${SEARCH_OUT}`);

    const chunkW = Math.ceil(info.fullW / COLS);
    const chunkH = Math.ceil(info.fullH / ROWS);

    const meta = {
      sourcePdf: path.basename(PDF_PATH),
      fullW: info.fullW,
      fullH: info.fullH,
      cols: COLS,
      rows: ROWS,
      chunkW,
      chunkH,
      chunks: []
    };

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cx = c * chunkW;
        const cy = r * chunkH;
        const cw = Math.min(chunkW, info.fullW - cx);
        const ch = Math.min(chunkH, info.fullH - cy);
        const name = `chunk_${r}_${c}.png`;
        const tChunk = Date.now();
        const res = await page.evaluate(
          (x, y, w, h, n) => window.renderAndUploadChunk(x, y, w, h, n),
          cx, cy, cw, ch, name
        );
        console.log(`Rendered ${name} (${cw}x${ch}) in ${Date.now() - tChunk}ms (${(res.bytes / 1024 / 1024).toFixed(2)} MB)`);
        meta.chunks.push({ r, c, cx, cy, cw, ch, name });
      }
    }

    fs.writeFileSync(path.join(CHUNKS_DIR, 'meta.json'), JSON.stringify(meta, null, 2));
    console.log('All chunks rendered!');
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
