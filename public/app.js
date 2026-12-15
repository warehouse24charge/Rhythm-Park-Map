/* global L */

const ICONS = {
  eye: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  save: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>`,
  ban: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
  note: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  obstacle: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  landmark: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.33-6-11a6 6 0 1 1 12 0c0 5.67-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>`,
  wrench: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  locate: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`,
};

const STATUS_META = {
  installed: {
    label: "ติดตั้งแล้ว",
    short: "ติดตั้งแล้ว",
    color: "#10b981",
    bg: "rgba(16, 185, 129, 0.2)",
    icon: ICONS.check,
  },
  pending: {
    label: "รอการติดตั้ง",
    short: "รอติดตั้ง",
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.2)",
    icon: ICONS.clock,
  },
  unavailable: {
    label: "ไม่สามารถติดตั้งได้",
    short: "ติดตั้งไม่ได้",
    color: "#f43f5e",
    bg: "rgba(100, 116, 139, 0.35)",
    icon: ICONS.ban,
  },
  issue: {
    label: "เครื่องมีปัญหา",
    short: "มีปัญหา",
    color: "#ef4444",
    bg: "rgba(239, 68, 68, 0.25)",
    icon: ICONS.alert,
  },
};

const NOTE_CATEGORIES = {
  general: { label: "หมายเหตุทั่วไป", icon: ICONS.note, color: "#3b82f6" },
  power: { label: "จุดจ่ายไฟ / ปลั๊ก / เจน", icon: ICONS.bolt, color: "#eab308" },
  obstacle: { label: "อุปสรรค / ห้ามวาง", icon: ICONS.obstacle, color: "#f97316" },
  landmark: { label: "จุดนัดพบ / จุดอ้างอิง", icon: ICONS.landmark, color: "#06b6d4" },
  maintenance: { label: "ตรวจสอบ / ซ่อมบำรุง", icon: ICONS.wrench, color: "#ec4899" },
};

const KIOSK_MODELS = [
  { id: "standard", label: "ตู้มาตรฐาน (24charge Standard)", ratio: [1.0, 1.0] },
  { id: "large", label: "ตู้ใหญ่ (Large / High-Capacity)", ratio: [1.25, 1.25] },
  { id: "compact", label: "ตู้เล็ก / ตั้งโต๊ะ (Mini)", ratio: [0.8, 0.8] },
];

const CURATED_ZONES = [
  { name: "kineticFIELD", query: "kineticfield" },
  { name: "circuitGROUNDS", query: "circuitgrounds" },
  { name: "stereoBLOOM", query: "stereobloom" },
  { name: "bionicJUNGLE", query: "bionicjungle" },
  { name: "STAGE 3", query: "stage 3" },
  { name: "DOWNTOWN EDC", query: "downtown edc" },
  { name: "DAISY FIELDS", query: "daisy fields" },
  { name: "RAINBOW ROAD", query: "rainbow road" },
  { name: "BINARY BEACH", query: "binary beach" },
  { name: "PIXEL FOREST", query: "pixel forest" },
  { name: "GA ENTRANCE", query: "ga entrance" },
  { name: "VIP 1", query: "vip 1" },
  { name: "STAFF VILLAGE", query: "staff village" },
  { name: "GEN AREA", query: "gen area" },
];

const MAJOR_LOCATIONS = [
  { name: "kineticFIELD", query: "kineticfield", x: 4787, y: 5374 },
  { name: "circuitGROUNDS", query: "circuitgrounds", x: 10093, y: 5729 },
  { name: "stereoBLOOM", query: "stereobloom", x: 8012, y: 8870 },
  { name: "bionicJUNGLE", query: "bionicjungle", x: 7827, y: 5483 },
  { name: "STAGE 3", query: "stage 3", x: 8192, y: 4418 },
  { name: "BOOMBOX", query: "boombox", x: 7856, y: 7499 },
  { name: "DOWNTOWN EDC", query: "downtown edc", x: 7012, y: 6476 },
  { name: "DAISY FIELDS", query: "daisy fields", x: 7374, y: 8491 },
  { name: "DAISY LANE", query: "daisy lane", x: 6718, y: 7750 },
  { name: "RAINBOW ROAD", query: "rainbow road", x: 6713, y: 6727 },
  { name: "BINARY BEACH", query: "binary beach", x: 6843, y: 7448 },
  { name: "BAMBOO VILLAGE", query: "bamboo village", x: 6033, y: 6971 },
  { name: "PIXEL FOREST", query: "pixel forest", x: 9192, y: 6076 },
  { name: "EDC PHOTO OP", query: "edc photo op", x: 8365, y: 7354 },
  { name: "ENTRANCE PORTAL", query: "entrance portal", x: 8826, y: 7641 },
  { name: "VIP 1", query: "vip 1", x: 4327, y: 5936 },
  { name: "VIP 2", query: "vip 2", x: 9679, y: 5435 },
  { name: "VIP 3", query: "vip 3", x: 8724, y: 4523 },
  { name: "SKYDECK", query: "skydeck entrance", x: 5796, y: 5716 },
  { name: "SHUTTLE & DROP OFF", query: "shuttle and drop off", x: 10650, y: 6832 },
  { name: "STAFF VILLAGE", query: "staff village", x: 10647, y: 2921 },
  { name: "ARTIST VILLAGE", query: "artist village", x: 8936, y: 3869 },
  { name: "SUPPLIER VILLAGE", query: "supplier village", x: 12395, y: 3138 },
];

const LOCAL_STORAGE_KEY = "rhythm_park_24charge_pins_v1";
const THEME_STORAGE_KEY = "rhythm_park_theme_v2";

const state = {
  mapInfo: null,
  searchLabels: [],
  pins: [],
  selectedId: null,
  isEditMode: false,
  theme: "light",
  activeTool: "select", // 'select' | 'kiosk' | 'note'
  activeFilter: "all", // 'all' | 'installed' | 'pending' | 'unavailable' | 'issue' | 'notes'
  activeTab: "kiosks", // 'kiosks' | 'notes' | 'tools'
  showLabels: true,
  showNotes: true,
  cloudEnabled: false,
  editProtected: false,
  editPin: sessionStorage.getItem("rhythm_park_edit_pin") || "",
  markersById: new Map(),
  rotateHandle: null,
  rotateLine: null,
  pulseMarker: null,
  saveTimers: new Map(),
};

let map = null;

function applyTheme(theme, persist = false) {
  const next = theme === "dark" ? "dark" : "light";
  state.theme = next;
  document.documentElement.setAttribute("data-theme", next);
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }
  const btn = document.getElementById("themeToggleBtn");
  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.innerHTML = next === "light" ? ICONS.moon : ICONS.sun;
  }
  if (btn) {
    const label = next === "light" ? "สลับเป็นโหมดกลางคืน" : "สลับเป็นโหมดกลางวัน";
    btn.title = label;
    btn.setAttribute("aria-label", label);
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(msg, duration = 2800, type = "info") {
  const el = document.getElementById("toast");
  el.classList.remove("toast-success", "toast-error");
  if (type === "success") {
    el.classList.add("toast-success");
    el.innerHTML = `${ICONS.check}<span>${escapeHtml(msg)}</span>`;
  } else if (type === "error") {
    el.classList.add("toast-error");
    el.innerHTML = `${ICONS.alert}<span>${escapeHtml(msg)}</span>`;
  } else {
    el.textContent = msg;
  }
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), duration);
}

function normalizeAngle(deg) {
  let a = Math.round(Number(deg) || 0) % 360;
  if (a < 0) a += 360;
  return a;
}

function angleToCompassText(deg) {
  const a = normalizeAngle(deg);
  const dirs = [
    "บน (เหนือ)",
    "บน-ขวา (NE)",
    "ขวา (ตะวันออก)",
    "ล่าง-ขวา (SE)",
    "ล่าง (ใต้)",
    "ล่าง-ซ้าย (SW)",
    "ซ้าย (ตะวันตก)",
    "บน-ซ้าย (NW)",
  ];
  const idx = Math.round(a / 45) % 8;
  return `${a}° • หัน${dirs[idx]}`;
}

function pxToLatLng(x, y) {
  return map.unproject([x, y], state.mapInfo.maxNativeZoom);
}

function latLngToPx(latlng) {
  const p = map.project(latlng, state.mapInfo.maxNativeZoom);
  return { x: Math.round(p.x), y: Math.round(p.y) };
}

function formatDateTime(iso) {
  if (!iso) return "-";
  try {
    return new Date(iso).toLocaleString("th-TH", {
      dateStyle: "short",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

// ======================================================
// Persistence / Cloudflare API Layer
// ======================================================
function saveLocalCache() {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state.pins));
  } catch {
    // ignore storage quota errors
  }
}

function loadLocalCache() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function apiHeaders() {
  const headers = { "Content-Type": "application/json" };
  if (state.editPin) headers["X-Edit-Pin"] = state.editPin;
  return headers;
}

async function initBackend() {
  const badge = document.getElementById("syncBadge");
  const syncText = document.getElementById("syncText") || badge;
  try {
    const res = await fetch("/api/health", { cache: "no-store" });
    if (!res.ok) throw new Error("Health check failed");
    const data = await res.json();
    state.cloudEnabled = Boolean(data.ok);
    state.editProtected = Boolean(data.editProtected);
    if (data.storage === "local-json-dev") {
      syncText.textContent = "โหมดทดสอบในเครื่อง (Local API)";
      badge.classList.add("synced");
      badge.classList.remove("local");
    } else {
      syncText.textContent = "ซิงก์ 24charge-db (D1) แล้ว";
      badge.classList.add("synced");
      badge.classList.remove("local");
    }
  } catch {
    state.cloudEnabled = false;
    syncText.textContent = "โหมดบันทึกในเครื่อง";
    badge.classList.add("local");
    badge.classList.remove("synced");
  }
}

async function fetchPinsFromBackend() {
  if (!state.cloudEnabled) {
    state.pins = loadLocalCache();
    return;
  }
  try {
    const res = await fetch("/api/pins", { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch pins");
    const data = await res.json();
    state.pins = Array.isArray(data.pins) ? data.pins : [];
    saveLocalCache();
  } catch (err) {
    console.warn("Falling back to local cache:", err);
    state.pins = loadLocalCache();
  }
}

async function persistPin(pin) {
  saveLocalCache();
  if (!state.cloudEnabled) return { ok: true, pin };

  try {
    const res = await fetch("/api/pins", {
      method: "POST",
      headers: apiHeaders(),
      body: JSON.stringify(pin),
    });
    if (res.status === 401) {
      showToast("ต้องยืนยันรหัส PIN สำหรับแก้ไขก่อนบันทึก", 3200, "error");
      promptForEditPin();
      return { ok: false, pin };
    }
    const data = await res.json();
    if (data.ok && data.pin) {
      const idx = state.pins.findIndex((p) => p.id === data.pin.id);
      if (idx >= 0) state.pins[idx] = data.pin;
      saveLocalCache();
      return { ok: true, pin: data.pin };
    }
    return { ok: false, pin };
  } catch (err) {
    console.error(err);
    showToast("บันทึกคลาวด์ไม่สำเร็จ เก็บสำรองในเครื่องแล้ว", 3200, "error");
    return { ok: false, pin };
  }
}

async function deletePinFromBackend(id) {
  saveLocalCache();
  if (!state.cloudEnabled) return true;
  try {
    const res = await fetch(`/api/pins/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: apiHeaders(),
    });
    if (res.status === 401) {
      showToast("ต้องยืนยันรหัส PIN สำหรับแก้ไข");
      promptForEditPin();
      return false;
    }
    return res.ok;
  } catch (err) {
    console.error(err);
    return false;
  }
}

// ======================================================
// Map Setup & Tile Layer
// ======================================================
async function initMap() {
  const [infoRes, searchRes] = await Promise.all([
    fetch("/data/map-info.json", { cache: "no-store" }),
    fetch("/data/map-search.json", { cache: "no-store" }),
  ]);
  state.mapInfo = await infoRes.json();
  const searchJson = await searchRes.json();
  state.searchLabels = Array.isArray(searchJson.items) ? searchJson.items : [];

  const { width, height, tileSize, minZoom, maxNativeZoom, maxZoom, tileVersion } = state.mapInfo;

  map = L.map("map", {
    crs: L.CRS.Simple,
    minZoom,
    maxZoom,
    zoomSnap: 0.25,
    zoomDelta: 0.5,
    wheelPxPerZoomLevel: 70,
    zoomAnimation: true,
    fadeAnimation: true,
    markerZoomAnimation: true,
    zoomControl: false,
    attributionControl: false,
  });

  L.control.zoom({ position: "topright" }).addTo(map);

  const sw = map.unproject([0, height], maxNativeZoom);
  const ne = map.unproject([width, 0], maxNativeZoom);
  const bounds = L.latLngBounds(sw, ne);
  const tileVer = tileVersion ? `?v=${encodeURIComponent(tileVersion)}` : "";

  L.tileLayer(`/tiles/{z}/{x}/{y}.webp${tileVer}`, {
    tileSize,
    minZoom,
    maxNativeZoom,
    maxZoom,
    bounds,
    noWrap: true,
    keepBuffer: 4,
  }).addTo(map);

  map.setMaxBounds(bounds.pad(0.22));
  map.fitBounds(bounds);

  map.on("zoom", () => {
    updateZoomReadout();
    syncKioskDimensionsOnZoom();
    updateRotateHandle();
  });

  map.on("zoomend", () => {
    updateZoomReadout();
    refreshKioskSizes();
    updateRotateHandle();
  });

  map.on("click", handleMapClick);
  updateZoomReadout();
  buildQuickZoneChips();
}

function updateZoomReadout() {
  if (!map || !state.mapInfo) return;
  const z = map.getZoom();
  const pct = Math.round((Math.pow(2, z) / Math.pow(2, state.mapInfo.maxNativeZoom)) * 100);
  document.getElementById("zoomReadout").textContent = `ซูม: ${pct}% (Lv ${z.toFixed(1)})`;
}

function buildQuickZoneChips() {
  const bar = document.getElementById("zoneBar");
  bar.innerHTML = "";
  for (const z of CURATED_ZONES) {
    const match = state.searchLabels.find((item) =>
      item.label.toLowerCase().includes(z.query)
    );
    if (!match) continue;
    const btn = document.createElement("button");
    btn.className = "zone-chip";
    btn.textContent = z.name;
    btn.addEventListener("click", () => flyToPixel(match.x, match.y, 4.25));
    bar.appendChild(btn);
  }
}

function flyToPixel(x, y, zoom = 4.5) {
  const latlng = pxToLatLng(x, y);
  map.flyTo(latlng, Math.max(map.getZoom(), zoom), { duration: 0.55 });
  flashPulseAt(latlng);
}

function flashPulseAt(latlng) {
  if (state.pulseMarker) {
    map.removeLayer(state.pulseMarker);
    state.pulseMarker = null;
  }
  state.pulseMarker = L.marker(latlng, {
    interactive: false,
    icon: L.divIcon({
      className: "search-pulse-wrapper",
      iconSize: [64, 64],
      iconAnchor: [32, 32],
      html: '<div class="search-pulse-ring"></div>',
    }),
  }).addTo(map);
  setTimeout(() => {
    if (state.pulseMarker) {
      map.removeLayer(state.pulseMarker);
      state.pulseMarker = null;
    }
  }, 2400);
}

// ======================================================
// Marker Rendering (24charge Rectangular Kiosk + Note Pins)
// ======================================================
function getKioskPixelDimensions(pin) {
  const z = map ? map.getZoom() : 2;
  const maxNative = state.mapInfo ? state.mapInfo.maxNativeZoom : 5;
  const userScale = Number(pin.sizeScale ?? 0.4);
  // Square 1:1 footprint, proportionally locked to map zoom (2^(z - maxNativeZoom))
  const mapScale = Math.pow(2, z - maxNative);
  const size = Math.max(8, Math.round(28 * mapScale * userScale));
  return { w: size, h: size };
}

function buildKioskIcon(pin) {
  const { w, h } = getKioskPixelDimensions(pin);
  const angle = normalizeAngle(pin.angle);
  const status = STATUS_META[pin.status] || STATUS_META.pending;
  const selectedClass = pin.id === state.selectedId ? "is-selected" : "";
  const machineNo = escapeHtml(pin.machineNo || "24C");

  // Scale border, front indicator, arrow, and font cleanly with current kiosk pixel width
  const borderW = w < 18 ? 1.5 : w < 34 ? 2 : 2.5;
  const frontH = w < 18 ? 2 : w < 34 ? 3 : 4;
  const arrowW = Math.max(3, Math.min(6, Math.round(w * 0.13)));
  const arrowH = Math.max(4, Math.min(10, Math.round(w * 0.2)));
  const arrowTop = -(arrowH + frontH);
  const fontSize = Math.min(13, Math.max(6, Math.round(w * 0.21)));
  const showInnerText = w >= 24;

  const showFloatingTag = pin.id === state.selectedId;
  const tagOffset = arrowH + frontH + 6;
  const tagHtml = showFloatingTag
    ? `<div class="kiosk-floating-tag">${escapeHtml(machineNo)} · ${escapeHtml(status.short)}</div>`
    : "";

  const styleVars = `--kiosk-border:${borderW}px;--kiosk-front-h:${frontH}px;--kiosk-arrow-w:${arrowW}px;--kiosk-arrow-h:${arrowH}px;--kiosk-arrow-top:${arrowTop}px;--kiosk-tag-offset:${tagOffset}px;--kiosk-font:${fontSize}px;`;

  const html = `
    <div class="kiosk-station status-${escapeHtml(pin.status || "pending")} ${selectedClass}" style="${styleVars}">
      <span class="kiosk-ripple"></span>
      <span class="kiosk-ripple kiosk-ripple-2"></span>
      <div class="kiosk-chassis" style="transform: rotate(${angle}deg);">
        <div class="kiosk-front-bar" title="ด้านหน้าตู้"></div>
        <div class="kiosk-front-arrow"></div>
        ${showInnerText ? `<span class="kiosk-label" style="transform: rotate(${-angle}deg);">${machineNo}</span>` : ""}
      </div>
      ${tagHtml}
    </div>
  `;

  return L.divIcon({
    className: "kiosk-marker-wrapper",
    iconSize: [w, h],
    iconAnchor: [w / 2, h / 2],
    html,
  });
}

function buildNoteIcon(pin) {
  const cat = NOTE_CATEGORIES[pin.category] || NOTE_CATEGORIES.general;
  const selectedClass = pin.id === state.selectedId ? "is-selected" : "";
  const title = escapeHtml(pin.title || "หมายเหตุ");
  const labelHtml = state.showLabels || pin.id === state.selectedId
    ? `<div class="note-pin-label">${title}</div>`
    : "";

  return L.divIcon({
    className: "note-marker-wrapper",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    html: `
      <div class="note-pin ${selectedClass}">
        <div class="note-pin-head" style="background: ${cat.color};">
          <span>${cat.icon}</span>
        </div>
        ${labelHtml}
      </div>
    `,
  });
}

function isPinVisible(pin) {
  if (pin.kind === "note") {
    if (!state.showNotes) return false;
    return state.activeFilter === "all" || state.activeFilter === "notes";
  }
  if (state.activeFilter === "notes") return false;
  if (state.activeFilter === "all") return true;
  return pin.status === state.activeFilter;
}

function renderMarkers() {
  // Remove existing markers not in pins or hidden
  const visibleIds = new Set();
  for (const pin of state.pins) {
    if (isPinVisible(pin)) visibleIds.add(pin.id);
  }

  for (const [id, marker] of state.markersById.entries()) {
    if (!visibleIds.has(id)) {
      map.removeLayer(marker);
      state.markersById.delete(id);
    }
  }

  for (const pin of state.pins) {
    if (!visibleIds.has(pin.id)) continue;
    const latlng = pxToLatLng(pin.x, pin.y);
    const icon = pin.kind === "note" ? buildNoteIcon(pin) : buildKioskIcon(pin);

    let marker = state.markersById.get(pin.id);
    if (!marker) {
      marker = L.marker(latlng, {
        icon,
        draggable: state.isEditMode,
        zIndexOffset: pin.kind === "kiosk" ? 300 : 100,
      });

      marker.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        selectPin(pin.id);
      });

      marker.on("drag", () => {
        if (pin.id === state.selectedId) {
          const px = latLngToPx(marker.getLatLng());
          pin.x = px.x;
          pin.y = px.y;
          updateRotateHandle();
        }
      });

      marker.on("dragend", async () => {
        const px = latLngToPx(marker.getLatLng());
        pin.x = px.x;
        pin.y = px.y;
        updateRotateHandle();
        await persistPin(pin);
        showToast("อัปเดตตำแหน่งแล้ว");
        renderPinLists();
      });

      marker.addTo(map);
      state.markersById.set(pin.id, marker);
    } else {
      marker.setLatLng(latlng);
      marker.setIcon(icon);
      marker.setZIndexOffset(
        pin.id === state.selectedId ? 900 : pin.kind === "kiosk" ? 300 : 100
      );
      if (marker.dragging) {
        if (state.isEditMode) marker.dragging.enable();
        else marker.dragging.disable();
      }
    }
  }

  updateRotateHandle();
}

function syncKioskDimensionsOnZoom() {
  for (const pin of state.pins) {
    if (pin.kind !== "kiosk") continue;
    const marker = state.markersById.get(pin.id);
    if (!marker || !marker._icon) continue;
    const { w, h } = getKioskPixelDimensions(pin);
    marker._icon.style.width = `${w}px`;
    marker._icon.style.height = `${h}px`;
    marker._icon.style.marginLeft = `${-w / 2}px`;
    marker._icon.style.marginTop = `${-h / 2}px`;
  }
}

function refreshKioskSizes() {
  for (const pin of state.pins) {
    if (pin.kind !== "kiosk") continue;
    const marker = state.markersById.get(pin.id);
    if (marker) marker.setIcon(buildKioskIcon(pin));
  }
}

function updateSinglePinMarker(pin) {
  const marker = state.markersById.get(pin.id);
  if (marker) {
    marker.setLatLng(pxToLatLng(pin.x, pin.y));
    marker.setIcon(pin.kind === "note" ? buildNoteIcon(pin) : buildKioskIcon(pin));
  }
  updateRotateHandle();
}

// ======================================================
// Direct On-Map Rotation Handle for Selected Kiosk
// ======================================================
function removeRotateHandle() {
  if (state.rotateHandle) {
    map.removeLayer(state.rotateHandle);
    state.rotateHandle = null;
  }
  if (state.rotateLine) {
    map.removeLayer(state.rotateLine);
    state.rotateLine = null;
  }
}

function getHandleLatLngForKiosk(pin) {
  const centerPt = map.latLngToLayerPoint(pxToLatLng(pin.x, pin.y));
  const { h } = getKioskPixelDimensions(pin);
  const rad = (normalizeAngle(pin.angle) * Math.PI) / 180;
  const dist = Math.max(50, h / 2 + 36);
  const hx = centerPt.x + Math.sin(rad) * dist;
  const hy = centerPt.y - Math.cos(rad) * dist;
  return map.layerPointToLatLng([hx, hy]);
}

function updateRotateHandle() {
  const pin = state.pins.find((p) => p.id === state.selectedId);
  if (!state.isEditMode || !pin || pin.kind !== "kiosk" || !isPinVisible(pin)) {
    removeRotateHandle();
    return;
  }

  const centerLL = pxToLatLng(pin.x, pin.y);
  const handleLL = getHandleLatLngForKiosk(pin);

  if (!state.rotateLine) {
    state.rotateLine = L.polyline([centerLL, handleLL], {
      color: "#38bdf8",
      weight: 2,
      dashArray: "4 4",
      interactive: false,
    }).addTo(map);
  } else {
    state.rotateLine.setLatLngs([centerLL, handleLL]);
  }

  if (!state.rotateHandle) {
    state.rotateHandle = L.marker(handleLL, {
      draggable: true,
      zIndexOffset: 1200,
      icon: L.divIcon({
        className: "rotate-handle-wrap",
        iconSize: [26, 26],
        iconAnchor: [13, 13],
        html: '<div class="rotate-handle-knob" title="ลากเพื่อหมุนทิศทางหน้าตู้">↻</div>',
      }),
    }).addTo(map);

    state.rotateHandle.on("drag", (e) => {
      const activePin = state.pins.find((p) => p.id === state.selectedId);
      if (!activePin) return;
      const cPt = map.latLngToLayerPoint(pxToLatLng(activePin.x, activePin.y));
      const hPt = map.latLngToLayerPoint(e.target.getLatLng());
      const dx = hPt.x - cPt.x;
      const dy = hPt.y - cPt.y;
      let angle = (Math.atan2(dx, -dy) * 180) / Math.PI;
      angle = normalizeAngle(angle);
      activePin.angle = angle;
      updateSinglePinMarker(activePin);
      syncInspectorRotationUI(angle);
    });

    state.rotateHandle.on("dragend", async () => {
      const activePin = state.pins.find((p) => p.id === state.selectedId);
      if (!activePin) return;
      updateRotateHandle();
      await persistPin(activePin);
      renderPinLists();
      showToast(`ตั้งทิศทาง ${activePin.machineNo} เป็น ${activePin.angle}°`);
    });
  } else {
    state.rotateHandle.setLatLng(handleLL);
  }
}

// ======================================================
// Adding & Selecting Pins
// ======================================================
function suggestNextMachineNo() {
  const nums = state.pins
    .filter((p) => p.kind === "kiosk")
    .map((p) => {
      const m = String(p.machineNo || "").match(/(\d+)$/);
      return m ? parseInt(m[1], 10) : 0;
    });
  const next = (nums.length ? Math.max(...nums) : 0) + 1;
  return `24C-${String(next).padStart(2, "0")}`;
}

async function handleMapClick(e) {
  if (!state.isEditMode || state.activeTool === "select") {
    if (state.selectedId) closeInspector();
    return;
  }

  const { x, y } = latLngToPx(e.latlng);
  if (x < 0 || y < 0 || x > state.mapInfo.width || y > state.mapInfo.height) {
    showToast("กรุณากดวางตำแหน่งภายในขอบเขตแผนที่");
    return;
  }

  if (state.activeTool === "kiosk") {
    const newKiosk = {
      id: `kiosk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      kind: "kiosk",
      company: "24charge",
      machineNo: suggestNextMachineNo(),
      status: "pending",
      angle: 0,
      model: "standard",
      sizeScale: 0.4,
      zone: findNearestMapZone(x, y),
      notes: "",
      x,
      y,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    state.pins.push(newKiosk);
    setActiveTool("select");
    await persistPin(newKiosk);
    selectPin(newKiosk.id);
    updateStatsAndLists();
    showToast(`วางตู้ ${newKiosk.machineNo} แล้ว — ปรับสถานะและทิศทางได้ทางขวา`);
  } else if (state.activeTool === "note") {
    const newNote = {
      id: `note_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      kind: "note",
      category: "general",
      title: "หมายเหตุใหม่",
      zone: findNearestMapZone(x, y),
      notes: "",
      x,
      y,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    state.pins.push(newNote);
    setActiveTool("select");
    await persistPin(newNote);
    selectPin(newNote.id);
    updateStatsAndLists();
    showToast("ปักหมุดหมายเหตุแล้ว");
  }
}

function resolveMajorLocationCoords(loc) {
  if (state.searchLabels.length > 0 && loc.query) {
    const match = state.searchLabels.find((item) =>
      item.label.toLowerCase().includes(loc.query)
    );
    if (match) return { x: match.x, y: match.y };
  }
  return { x: loc.x, y: loc.y };
}

function findNearestMapZone(x, y) {
  let bestName = "";
  let bestDist = Infinity;
  for (const loc of MAJOR_LOCATIONS) {
    const pt = resolveMajorLocationCoords(loc);
    const d = Math.hypot(pt.x - x, pt.y - y);
    if (d < bestDist) {
      bestDist = d;
      bestName = loc.name;
    }
  }
  return bestName;
}

function selectPin(id) {
  state.selectedId = id;
  renderMarkers();
  renderPinLists();
  renderInspector();
}

function closeInspector() {
  state.selectedId = null;
  document.getElementById("inspector").classList.add("hidden");
  document.body.classList.remove("inspector-open");
  renderMarkers();
  renderPinLists();
}

// ======================================================
// Inspector Panel (View & Edit Modes)
// ======================================================
function renderInspector() {
  const panel = document.getElementById("inspector");
  const body = document.getElementById("inspectorBody");
  const badge = document.getElementById("inspectorBadge");
  const titleEl = document.getElementById("inspectorTitle");

  const pin = state.pins.find((p) => p.id === state.selectedId);
  if (!pin) {
    panel.classList.add("hidden");
    document.body.classList.remove("inspector-open");
    return;
  }

  panel.classList.remove("hidden");
  document.body.classList.add("inspector-open");

  if (pin.kind === "kiosk") {
    const st = STATUS_META[pin.status] || STATUS_META.pending;
    badge.textContent = "24charge Kiosk";
    badge.style.background = st.bg;
    badge.style.color = st.color;
    titleEl.textContent = `ตู้เช่า ${pin.machineNo || "-"}`;

    if (!state.isEditMode) {
      body.innerHTML = `
        <div class="readonly-card">
          <div class="readonly-row">
            <span class="readonly-label">บริษัท</span>
            <strong>24charge Power Bank</strong>
          </div>
          <div class="readonly-row">
            <span class="readonly-label">หมายเลขเครื่อง</span>
            <strong>${escapeHtml(pin.machineNo || "-")}</strong>
          </div>
          <div class="readonly-row">
            <span class="readonly-label">สถานะปัจจุบัน</span>
            <span class="status-pill-sm" style="background:${st.bg};color:${st.color};">${st.icon} ${st.label}</span>
          </div>
          <div class="readonly-row">
            <span class="readonly-label">ทิศทางหน้าตู้</span>
            <strong>${escapeHtml(angleToCompassText(pin.angle))}</strong>
          </div>
          <div class="readonly-row">
            <span class="readonly-label">โซนใกล้เคียง</span>
            <span>${escapeHtml(pin.zone || "-")}</span>
          </div>
          <div class="readonly-row">
            <span class="readonly-label">อัปเดตล่าสุด</span>
            <span>${escapeHtml(formatDateTime(pin.updatedAt))}</span>
          </div>
          <div class="readonly-notes">${escapeHtml(pin.notes || "ไม่มีหมายเหตุเพิ่มเติม")}</div>
        </div>
        <button id="switchToEditFromInspector" class="primary-btn" style="width:100%;">${ICONS.edit} แก้ไขข้อมูลตู้นี้</button>
      `;
      document
        .getElementById("switchToEditFromInspector")
        .addEventListener("click", () => toggleEditMode(true));
      return;
    }

    body.innerHTML = `
      <div class="field">
        <label for="fMachineNo">หมายเลขเครื่อง (24CHARGE)</label>
        <input type="text" id="fMachineNo" value="${escapeHtml(pin.machineNo || "")}" placeholder="เช่น 24C-01, 001..." autocomplete="off" />
      </div>

      <div class="field">
        <label>สถานะการติดตั้ง / การทำงาน</label>
        <div class="status-select-grid" id="statusPicker">
          ${Object.entries(STATUS_META)
            .map(
              ([key, meta]) => `
            <button type="button" class="status-option-btn ${pin.status === key ? "selected" : ""}" data-status="${key}">
              <span class="dot" style="background:${meta.color};"></span>
              <span>${meta.label}</span>
            </button>`
            )
            .join("")}
        </div>
      </div>

      <div class="field">
        <label>ทิศทางที่หน้าตู้หันไป (ลาก ↻ บนแมพ หรือหมุนเข็มด้านล่าง)</label>
        <div class="rotation-box">
          <div class="rotation-top">
            <div class="compass-dial" id="compassDial" title="คลิกหรือลากเพื่อหมุนทิศทางหน้าตู้">
              <span class="compass-cardinal compass-n">บน 0°</span>
              <span class="compass-cardinal compass-e">90°</span>
              <span class="compass-cardinal compass-s">180°</span>
              <span class="compass-cardinal compass-w">270°</span>
              <div class="compass-preview-rect" id="compassPreviewRect" style="transform: rotate(${normalizeAngle(pin.angle)}deg);"></div>
            </div>
            <div class="rotation-sliders">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                <span id="angleText" style="font-size:12px;font-weight:700;color:var(--accent-text);">${escapeHtml(angleToCompassText(pin.angle))}</span>
                <input type="number" id="fAngleNum" min="0" max="359" value="${normalizeAngle(pin.angle)}" style="width:64px;padding:4px 6px;font-size:12px;" />
              </div>
              <input type="range" id="fAngleRange" min="0" max="359" value="${normalizeAngle(pin.angle)}" />
            </div>
          </div>
        </div>
      </div>

      <div class="field">
        <label for="fSizeScale">ขนาดสัญลักษณ์ (<span id="sizeScaleVal">${Number(pin.sizeScale ?? 0.4).toFixed(2)}x</span>)</label>
        <input type="range" id="fSizeScale" min="0.2" max="2.5" step="0.05" value="${Number(pin.sizeScale ?? 0.4)}" style="width:100%;margin-top:6px;accent-color:#00c73d;" />
      </div>

      <div class="field">
        <label for="fZone">โซน / จุดอ้างอิง</label>
        <div class="zone-input-row">
          <input type="text" id="fZone" value="${escapeHtml(pin.zone || "")}" placeholder="เช่น stereoBLOOM / kineticFIELD" />
          <button type="button" id="detectZoneBtn" class="icon-btn" title="ดึงจุดอ้างอิงจากโลเคชั่นใหญ่ใกล้เคียง" aria-label="ดึงจุดอ้างอิงจากโลเคชั่นใหญ่ใกล้เคียง">${ICONS.locate}</button>
        </div>
      </div>

      <div class="field">
        <label for="fNotes">รายละเอียดเพิ่มเติม / ปัญหาที่พบ</label>
        <textarea id="fNotes" rows="3" placeholder="เช่น รอเดินสายไฟ, วางใกล้เสาไฟโซน VIP, เครื่องหน้าจอดับ...">${escapeHtml(pin.notes || "")}</textarea>
      </div>

      <div class="inspector-actions">
        <button type="button" id="deletePinBtn" class="danger-btn">${ICONS.trash} ลบ</button>
        <button type="button" id="savePinBtn" class="primary-btn">${ICONS.save} บันทึกข้อมูล</button>
      </div>
    `;

    bindKioskEditorEvents(pin);
  } else {
    // Note Pin Inspector
    const cat = NOTE_CATEGORIES[pin.category] || NOTE_CATEGORIES.general;
    badge.innerHTML = `<span style="display:inline-flex;align-items:center;gap:5px;">${cat.icon} ${escapeHtml(cat.label)}</span>`;
    badge.style.background = "var(--note-badge-bg)";
    badge.style.color = "var(--note-badge-text)";
    titleEl.textContent = pin.title || "หมายเหตุบนแผนที่";

    if (!state.isEditMode) {
      body.innerHTML = `
        <div class="readonly-card">
          <div class="readonly-row">
            <span class="readonly-label">ประเภทหมุด</span>
            <strong>${cat.icon} ${escapeHtml(cat.label)}</strong>
          </div>
          <div class="readonly-row">
            <span class="readonly-label">หัวข้อ</span>
            <strong>${escapeHtml(pin.title || "-")}</strong>
          </div>
          <div class="readonly-row">
            <span class="readonly-label">โซนใกล้เคียง</span>
            <span>${escapeHtml(pin.zone || "-")}</span>
          </div>
          <div class="readonly-row">
            <span class="readonly-label">อัปเดตล่าสุด</span>
            <span>${escapeHtml(formatDateTime(pin.updatedAt))}</span>
          </div>
          <div class="readonly-notes">${escapeHtml(pin.notes || "ไม่มีรายละเอียดเพิ่มเติม")}</div>
        </div>
        <button id="switchToEditFromInspector" class="primary-btn" style="width:100%;">${ICONS.edit} แก้ไขหมายเหตุนี้</button>
      `;
      document
        .getElementById("switchToEditFromInspector")
        .addEventListener("click", () => toggleEditMode(true));
      return;
    }

    body.innerHTML = `
      <div class="field">
        <label for="nCategory">หมวดหมู่หมุด</label>
        <select id="nCategory">
          ${Object.entries(NOTE_CATEGORIES)
            .map(
              ([k, c]) => `<option value="${k}" ${pin.category === k ? "selected" : ""}>${c.label}</option>`
            )
            .join("")}
        </select>
      </div>
      <div class="field">
        <label for="nTitle">หัวข้อหมายเหตุ</label>
        <input type="text" id="nTitle" value="${escapeHtml(pin.title || "")}" placeholder="เช่น จุดดึงไฟ 220V / พื้นที่น้ำขัง" />
      </div>
      <div class="field">
        <label for="nZone">โซน / จุดอ้างอิง</label>
        <div class="zone-input-row">
          <input type="text" id="nZone" value="${escapeHtml(pin.zone || "")}" placeholder="เช่น stereoBLOOM / kineticFIELD" />
          <button type="button" id="detectZoneBtn" class="icon-btn" title="ดึงจุดอ้างอิงจากโลเคชั่นใหญ่ใกล้เคียง" aria-label="ดึงจุดอ้างอิงจากโลเคชั่นใหญ่ใกล้เคียง">${ICONS.locate}</button>
        </div>
      </div>
      <div class="field">
        <label for="nNotes">รายละเอียดหมายเหตุ</label>
        <textarea id="nNotes" rows="4" placeholder="เขียนข้อความบันทึกช่วยจำสำหรับทีมงาน...">${escapeHtml(pin.notes || "")}</textarea>
      </div>
      <div class="inspector-actions">
        <button type="button" id="deletePinBtn" class="danger-btn">${ICONS.trash} ลบ</button>
        <button type="button" id="savePinBtn" class="primary-btn">${ICONS.save} บันทึกหมายเหตุ</button>
      </div>
    `;

    bindNoteEditorEvents(pin);
  }
}

function scheduleAutoSave(pin) {
  const prev = state.saveTimers.get(pin.id);
  if (prev) clearTimeout(prev);
  const t = setTimeout(async () => {
    state.saveTimers.delete(pin.id);
    await persistPin(pin);
    updateStatsAndLists();
  }, 450);
  state.saveTimers.set(pin.id, t);
}

function flushSaveTimer(pinId) {
  const prev = state.saveTimers.get(pinId);
  if (prev) {
    clearTimeout(prev);
    state.saveTimers.delete(pinId);
  }
}

function syncInspectorRotationUI(angle) {
  const a = normalizeAngle(angle);
  const preview = document.getElementById("compassPreviewRect");
  const range = document.getElementById("fAngleRange");
  const num = document.getElementById("fAngleNum");
  const txt = document.getElementById("angleText");
  if (preview) preview.style.transform = `rotate(${a}deg)`;
  if (range) range.value = a;
  if (num) num.value = a;
  if (txt) txt.textContent = angleToCompassText(a);
}

function bindKioskEditorEvents(pin) {
  const machineInput = document.getElementById("fMachineNo");
  const sizeScaleInput = document.getElementById("fSizeScale");
  const zoneInput = document.getElementById("fZone");
  const notesInput = document.getElementById("fNotes");
  const angleRange = document.getElementById("fAngleRange");
  const angleNum = document.getElementById("fAngleNum");
  const dial = document.getElementById("compassDial");

  const applyAngle = (deg, saveNow = false) => {
    pin.angle = normalizeAngle(deg);
    syncInspectorRotationUI(pin.angle);
    updateSinglePinMarker(pin);
    if (saveNow) persistPin(pin).then(updateStatsAndLists);
    else scheduleAutoSave(pin);
  };

  machineInput.addEventListener("input", () => {
    pin.machineNo = machineInput.value;
    document.getElementById("inspectorTitle").textContent = `ตู้เช่า ${pin.machineNo || "-"}`;
    updateSinglePinMarker(pin);
    scheduleAutoSave(pin);
  });

  document.querySelectorAll("#statusPicker .status-option-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      pin.status = btn.dataset.status;
      document
        .querySelectorAll("#statusPicker .status-option-btn")
        .forEach((b) => b.classList.toggle("selected", b === btn));
      const st = STATUS_META[pin.status];
      const badge = document.getElementById("inspectorBadge");
      badge.style.background = st.bg;
      badge.style.color = st.color;
      updateSinglePinMarker(pin);
      await persistPin(pin);
      updateStatsAndLists();
    });
  });

  angleRange.addEventListener("input", () => applyAngle(angleRange.value, false));
  angleNum.addEventListener("input", () => applyAngle(angleNum.value, false));

  // Interactive Compass Dial drag
  let draggingDial = false;
  const updateFromDialPointer = (clientX, clientY, commit = false) => {
    const rect = dial.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const angle = (Math.atan2(clientX - cx, -(clientY - cy)) * 180) / Math.PI;
    applyAngle(angle, commit);
  };
  dial.addEventListener("pointerdown", (e) => {
    draggingDial = true;
    dial.setPointerCapture(e.pointerId);
    updateFromDialPointer(e.clientX, e.clientY, false);
  });
  dial.addEventListener("pointermove", (e) => {
    if (draggingDial) updateFromDialPointer(e.clientX, e.clientY, false);
  });
  dial.addEventListener("pointerup", (e) => {
    if (!draggingDial) return;
    draggingDial = false;
    updateFromDialPointer(e.clientX, e.clientY, true);
  });

  sizeScaleInput.addEventListener("input", () => {
    pin.sizeScale = Number(sizeScaleInput.value);
    document.getElementById("sizeScaleVal").textContent = `${pin.sizeScale.toFixed(2)}x`;
    updateSinglePinMarker(pin);
    scheduleAutoSave(pin);
  });

  zoneInput.addEventListener("input", () => {
    pin.zone = zoneInput.value;
    scheduleAutoSave(pin);
  });

  const detectZoneBtn = document.getElementById("detectZoneBtn");
  if (detectZoneBtn) {
    detectZoneBtn.addEventListener("click", () => {
      const detected = findNearestMapZone(pin.x, pin.y);
      zoneInput.value = detected;
      pin.zone = detected;
      scheduleAutoSave(pin);
      if (detected) showToast(`จุดอ้างอิงใกล้เคียง: ${detected}`, 2000);
    });
  }

  notesInput.addEventListener("input", () => {
    pin.notes = notesInput.value;
    scheduleAutoSave(pin);
  });

  document.getElementById("savePinBtn").addEventListener("click", async (e) => {
    const saveBtn = e.currentTarget;
    flushSaveTimer(pin.id);
    saveBtn.disabled = true;
    saveBtn.textContent = "กำลังบันทึก...";
    const res = await persistPin(pin);
    saveBtn.disabled = false;
    if (res && res.ok) {
      updateStatsAndLists();
      showToast(`บันทึกตู้ ${pin.machineNo || ""} เรียบร้อยแล้ว`, 3200, "success");
      saveBtn.classList.add("is-saved");
      saveBtn.innerHTML = `${ICONS.check} บันทึกแล้ว!`;
      setTimeout(() => {
        if (!document.body.contains(saveBtn)) return;
        saveBtn.classList.remove("is-saved");
        saveBtn.innerHTML = `${ICONS.save} บันทึกข้อมูล`;
      }, 1800);
    } else {
      saveBtn.innerHTML = `${ICONS.save} บันทึกข้อมูล`;
      showToast("บันทึกข้อมูลไม่สำเร็จ กรุณาลองใหม่", 3200, "error");
    }
  });

  document.getElementById("deletePinBtn").addEventListener("click", async () => {
    if (!confirm(`ต้องการลบตู้ ${pin.machineNo || "นี้"} ออกจากแผนที่ใช่ไหม?`)) return;
    state.pins = state.pins.filter((p) => p.id !== pin.id);
    await deletePinFromBackend(pin.id);
    closeInspector();
    updateStatsAndLists();
    showToast("ลบหมุดแล้ว");
  });
}

function bindNoteEditorEvents(pin) {
  const catSel = document.getElementById("nCategory");
  const titleIn = document.getElementById("nTitle");
  const zoneIn = document.getElementById("nZone");
  const notesIn = document.getElementById("nNotes");

  catSel.addEventListener("change", () => {
    pin.category = catSel.value;
    const cat = NOTE_CATEGORIES[pin.category] || NOTE_CATEGORIES.general;
    const badge = document.getElementById("inspectorBadge");
    if (badge) badge.innerHTML = `<span style="display:inline-flex;align-items:center;gap:5px;">${cat.icon} ${escapeHtml(cat.label)}</span>`;
    updateSinglePinMarker(pin);
    scheduleAutoSave(pin);
  });
  titleIn.addEventListener("input", () => {
    pin.title = titleIn.value;
    document.getElementById("inspectorTitle").textContent = pin.title || "หมายเหตุบนแผนที่";
    updateSinglePinMarker(pin);
    scheduleAutoSave(pin);
  });
  zoneIn.addEventListener("input", () => {
    pin.zone = zoneIn.value;
    scheduleAutoSave(pin);
  });
  const detectZoneBtn = document.getElementById("detectZoneBtn");
  if (detectZoneBtn) {
    detectZoneBtn.addEventListener("click", () => {
      const detected = findNearestMapZone(pin.x, pin.y);
      zoneIn.value = detected;
      pin.zone = detected;
      scheduleAutoSave(pin);
      if (detected) showToast(`จุดอ้างอิงใกล้เคียง: ${detected}`, 2000);
    });
  }
  notesIn.addEventListener("input", () => {
    pin.notes = notesIn.value;
    scheduleAutoSave(pin);
  });

  document.getElementById("savePinBtn").addEventListener("click", async (e) => {
    const saveBtn = e.currentTarget;
    flushSaveTimer(pin.id);
    saveBtn.disabled = true;
    saveBtn.textContent = "กำลังบันทึก...";
    const res = await persistPin(pin);
    saveBtn.disabled = false;
    if (res && res.ok) {
      updateStatsAndLists();
      showToast("บันทึกหมายเหตุเรียบร้อยแล้ว", 3200, "success");
      saveBtn.classList.add("is-saved");
      saveBtn.innerHTML = `${ICONS.check} บันทึกแล้ว!`;
      setTimeout(() => {
        if (!document.body.contains(saveBtn)) return;
        saveBtn.classList.remove("is-saved");
        saveBtn.innerHTML = `${ICONS.save} บันทึกหมายเหตุ`;
      }, 1800);
    } else {
      saveBtn.innerHTML = `${ICONS.save} บันทึกหมายเหตุ`;
      showToast("บันทึกหมายเหตุไม่สำเร็จ กรุณาลองใหม่", 3200, "error");
    }
  });
  document.getElementById("deletePinBtn").addEventListener("click", async () => {
    if (!confirm(`ต้องการลบหมายเหตุ "${pin.title || ""}" ใช่ไหม?`)) return;
    state.pins = state.pins.filter((p) => p.id !== pin.id);
    await deletePinFromBackend(pin.id);
    closeInspector();
    updateStatsAndLists();
    showToast("ลบหมายเหตุแล้ว");
  });
}

// ======================================================
// Sidebar Stats & Lists
// ======================================================
function updateStatsAndLists() {
  const kiosks = state.pins.filter((p) => p.kind === "kiosk");
  const notes = state.pins.filter((p) => p.kind === "note");

  document.getElementById("totalKioskCount").textContent = `${kiosks.length} ตู้`;
  document.getElementById("countAll").textContent = kiosks.length;
  document.getElementById("countInstalled").textContent = kiosks.filter((p) => p.status === "installed").length;
  document.getElementById("countPending").textContent = kiosks.filter((p) => p.status === "pending").length;
  document.getElementById("countUnavailable").textContent = kiosks.filter((p) => p.status === "unavailable").length;
  document.getElementById("countIssue").textContent = kiosks.filter((p) => p.status === "issue").length;
  document.getElementById("countNotes").textContent = notes.length;

  renderPinLists();
}

function renderPinLists() {
  const container = document.getElementById("tabListContent");
  if (state.activeTab === "tools") return;

  if (state.activeTab === "kiosks") {
    const kiosks = state.pins.filter((p) => {
      if (p.kind !== "kiosk") return false;
      if (state.activeFilter !== "all" && state.activeFilter !== "notes") {
        return p.status === state.activeFilter;
      }
      return true;
    });

    if (!kiosks.length) {
      container.innerHTML = `<div class="list-empty">ยังไม่มีรายการตู้ 24charge ในตัวกรองนี้<br/>กดเปิด <b>โหมดแก้ไข</b> แล้วกด <b>+ วางตู้ 24charge</b> เพื่อเริ่มปักตำแหน่ง</div>`;
      return;
    }

    container.innerHTML = kiosks
      .map((k) => {
        const st = STATUS_META[k.status] || STATUS_META.pending;
        const selected = k.id === state.selectedId ? "selected" : "";
        return `
          <button class="pin-list-item ${selected}" data-pin-id="${escapeHtml(k.id)}">
            <span class="pin-list-badge" style="background:${st.color};"></span>
            <div class="pin-list-meta">
              <div class="pin-list-title">
                <span>${escapeHtml(k.machineNo || "-")}</span>
                <span class="status-pill-sm" style="background:${st.bg};color:${st.color};">${st.label}</span>
              </div>
              <div class="pin-list-sub">หัน ${normalizeAngle(k.angle)}°${k.zone ? ` · ${escapeHtml(k.zone)}` : ""}${k.notes ? ` · ${escapeHtml(k.notes)}` : ""}</div>
            </div>
          </button>
        `;
      })
      .join("");
  } else if (state.activeTab === "notes") {
    const notes = state.pins.filter((p) => p.kind === "note");
    if (!notes.length) {
      container.innerHTML = `<div class="list-empty">ยังไม่มีหมุดหมายเหตุอื่นๆ<br/>กดเปิด <b>โหมดแก้ไข</b> แล้วกด <b>+ ปักหมายเหตุ</b></div>`;
      return;
    }
    container.innerHTML = notes
      .map((n) => {
        const cat = NOTE_CATEGORIES[n.category] || NOTE_CATEGORIES.general;
        const selected = n.id === state.selectedId ? "selected" : "";
        return `
          <button class="pin-list-item ${selected}" data-pin-id="${escapeHtml(n.id)}">
            <span>${cat.icon}</span>
            <div class="pin-list-meta">
              <div class="pin-list-title"><span>${escapeHtml(n.title || "หมายเหตุ")}</span></div>
              <div class="pin-list-sub">${escapeHtml(n.notes || n.zone || cat.label)}</div>
            </div>
          </button>
        `;
      })
      .join("");
  }

  container.querySelectorAll("[data-pin-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.pinId;
      const pin = state.pins.find((p) => p.id === id);
      if (!pin) return;
      flyToPixel(pin.x, pin.y, 4.5);
      selectPin(id);
    });
  });
}

// ======================================================
// Mode & Tool State
// ======================================================
async function promptForEditPin() {
  return new Promise((resolve) => {
    const modal = document.getElementById("pinModal");
    const input = document.getElementById("editPinInput");
    modal.classList.remove("hidden");
    input.value = "";
    input.focus();

    const cleanup = () => {
      modal.classList.add("hidden");
      cancelBtn.removeEventListener("click", onCancel);
      confirmBtn.removeEventListener("click", onConfirm);
      input.removeEventListener("keydown", onKeyDown);
    };

    const cancelBtn = document.getElementById("cancelPinModalBtn");
    const confirmBtn = document.getElementById("confirmPinModalBtn");

    const onCancel = () => {
      cleanup();
      resolve(false);
    };
    const onConfirm = async () => {
      const val = input.value;
      const res = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Edit-Pin": val },
      });
      const data = await res.json();
      if (data.ok) {
        state.editPin = val;
        sessionStorage.setItem("rhythm_park_edit_pin", val);
        cleanup();
        resolve(true);
      } else {
        showToast("รหัส PIN ไม่ถูกต้อง");
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Enter") onConfirm();
      if (e.key === "Escape") onCancel();
    };

    cancelBtn.addEventListener("click", onCancel);
    confirmBtn.addEventListener("click", onConfirm);
    input.addEventListener("keydown", onKeyDown);
  });
}

async function toggleEditMode(forceState = null) {
  const next = forceState !== null ? Boolean(forceState) : !state.isEditMode;

  if (next && state.cloudEnabled && state.editProtected && !state.editPin) {
    const ok = await promptForEditPin();
    if (!ok) return;
  }

  state.isEditMode = next;
  const btn = document.getElementById("modeToggleBtn");
  const icon = document.getElementById("modeIcon");
  const label = document.getElementById("modeLabel");
  const tools = document.getElementById("editTools");

  btn.classList.toggle("editing", state.isEditMode);
  tools.classList.toggle("hidden", !state.isEditMode);
  icon.innerHTML = state.isEditMode ? ICONS.edit : ICONS.eye;
  label.textContent = state.isEditMode ? "โหมดแก้ไข" : "โหมดดู";

  if (!state.isEditMode) {
    setActiveTool("select");
  }
  renderMarkers();
  renderInspector();
}

function setActiveTool(tool) {
  state.activeTool = tool;
  document.querySelectorAll("#editTools .tool-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tool === tool);
  });
  const mapEl = document.getElementById("map");
  const banner = document.getElementById("placementBanner");
  const text = document.getElementById("placementText");

  if (tool === "kiosk") {
    mapEl.classList.add("placing-cursor");
    banner.classList.remove("hidden");
    text.textContent = "คลิกบนแผนที่ตรงจุดที่ต้องการวางตู้ 24CHARGE";
  } else if (tool === "note") {
    mapEl.classList.add("placing-cursor");
    banner.classList.remove("hidden");
    text.textContent = "คลิกบนแผนที่เพื่อปักหมุดหมายเหตุ";
  } else {
    mapEl.classList.remove("placing-cursor");
    banner.classList.add("hidden");
  }
}

// ======================================================
// Search (Kiosks + Notes + 1,656 PDF Map Labels)
// ======================================================
function setupSearch() {
  const input = document.getElementById("searchInput");
  const resultsEl = document.getElementById("searchResults");

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      resultsEl.classList.add("hidden");
      return;
    }

    const matches = [];

    for (const p of state.pins) {
      if (p.kind === "kiosk") {
        const hay = `${p.machineNo} ${p.zone} ${p.notes}`.toLowerCase();
        if (hay.includes(q)) {
          const st = STATUS_META[p.status] || STATUS_META.pending;
          matches.push({
            label: `${p.machineNo || "ตู้ 24CHARGE"} (${st.short})`,
            tag: p.zone || "24CHARGE",
            x: p.x,
            y: p.y,
            pinId: p.id,
          });
        }
      } else {
        const hay = `${p.title} ${p.zone} ${p.notes}`.toLowerCase();
        if (hay.includes(q)) {
          matches.push({
            label: `${p.title}`,
            tag: "หมายเหตุ",
            x: p.x,
            y: p.y,
            pinId: p.id,
          });
        }
      }
    }

    let zoneHits = 0;
    for (const item of state.searchLabels) {
      if (item.label.toLowerCase().includes(q)) {
        matches.push({
          label: item.label,
          tag: "โซนในแมพ",
          x: item.x,
          y: item.y,
        });
        zoneHits++;
        if (zoneHits >= 20) break;
      }
    }

    if (!matches.length) {
      resultsEl.innerHTML = `<div style="padding:10px;color:var(--text-muted);font-size:12.5px;">ไม่พบ "${escapeHtml(input.value)}"</div>`;
      resultsEl.classList.remove("hidden");
      return;
    }

    resultsEl.innerHTML = matches
      .slice(0, 25)
      .map(
        (m, idx) => `
        <button class="search-item" data-idx="${idx}">
          <span>${escapeHtml(m.label)}</span>
          <span class="search-tag">${escapeHtml(m.tag)}</span>
        </button>`
      )
      .join("");

    resultsEl.classList.remove("hidden");
    resultsEl.querySelectorAll("[data-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = matches[Number(btn.dataset.idx)];
        flyToPixel(m.x, m.y, 4.75);
        if (m.pinId) selectPin(m.pinId);
        resultsEl.classList.add("hidden");
      });
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) resultsEl.classList.add("hidden");
  });
}

// ======================================================
// Export / Import / Share Utilities
// ======================================================
function copyShareUrl(viewOnly = true) {
  const url = new URL(window.location.href);
  if (viewOnly) url.searchParams.set("view", "1");
  else url.searchParams.delete("view");
  navigator.clipboard.writeText(url.toString()).then(
    () => showToast(viewOnly ? "คัดลอกลิงก์แบบดูอย่างเดียวแล้ว ส่งให้คนอื่นดูได้เลย!" : "คัดลอกลิงก์สำหรับแก้ไขแล้ว"),
    () => prompt("คัดลอกลิงก์ด้านล่างนี้:", url.toString())
  );
}

function exportCsv() {
  const header = ["ประเภท", "หมายเลขเครื่อง/หัวข้อ", "สถานะ/หมวดหมู่", "หันหน้า(องศา)", "โซน", "รายละเอียด", "พิกัดX", "พิกัดY", "อัปเดตล่าสุด"];
  const rows = state.pins.map((p) => {
    if (p.kind === "kiosk") {
      const st = STATUS_META[p.status] || STATUS_META.pending;
      return ["24charge Kiosk", p.machineNo || "", st.label, normalizeAngle(p.angle), p.zone || "", p.notes || "", p.x, p.y, p.updatedAt || ""];
    }
    const cat = NOTE_CATEGORIES[p.category] || NOTE_CATEGORIES.general;
    return ["หมายเหตุ", p.title || "", cat.label, "-", p.zone || "", p.notes || "", p.x, p.y, p.updatedAt || ""];
  });

  const csvContent =
    "\uFEFF" +
    [header, ...rows]
      .map((r) => r.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `rhythm-park-24charge-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
}

function exportJson() {
  const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), pins: state.pins }, null, 2)], {
    type: "application/json",
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `rhythm-park-24charge-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

async function importJsonFile(file) {
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const pins = Array.isArray(parsed) ? parsed : parsed.pins;
    if (!Array.isArray(pins)) throw new Error("รูปแบบไฟล์ JSON ไม่ถูกต้อง");

    if (state.cloudEnabled) {
      const res = await fetch("/api/pins/bulk", {
        method: "POST",
        headers: apiHeaders(),
        body: JSON.stringify({ pins, mode: "merge" }),
      });
      if (res.status === 401) {
        showToast("ต้องยืนยันรหัส PIN ก่อนนำเข้าข้อมูล");
        await promptForEditPin();
        return;
      }
      const data = await res.json();
      if (data.ok) state.pins = data.pins;
    } else {
      const byId = new Map(state.pins.map((p) => [p.id, p]));
      for (const p of pins) byId.set(p.id, p);
      state.pins = Array.from(byId.values());
    }
    saveLocalCache();
    renderMarkers();
    updateStatsAndLists();
    showToast(`นำเข้าข้อมูลสำเร็จ (${pins.length} รายการ)`);
  } catch (err) {
    showToast("นำเข้าไฟล์ไม่สำเร็จ: " + err.message);
  }
}

// ======================================================
// Wire UI & Boot
// ======================================================
function wireUI() {
  const sidebar = document.getElementById("sidebar");
  document.getElementById("toggleSidebarBtn").addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
    document.body.classList.toggle("sidebar-collapsed", sidebar.classList.contains("collapsed"));
  });

  // Collapse sidebar automatically on narrow mobile screens
  if (window.innerWidth <= 820) {
    sidebar.classList.add("collapsed");
    document.body.classList.add("sidebar-collapsed");
  }

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    applyTheme(state.theme === "light" ? "dark" : "light", true);
  });
  document.getElementById("modeToggleBtn").addEventListener("click", () => toggleEditMode());
  document.getElementById("shareBtn").addEventListener("click", () => copyShareUrl(true));
  document.getElementById("copyViewLinkBtn").addEventListener("click", () => copyShareUrl(true));
  document.getElementById("copyEditLinkBtn").addEventListener("click", () => copyShareUrl(false));

  document.querySelectorAll("#editTools .tool-btn").forEach((btn) => {
    btn.addEventListener("click", () => setActiveTool(btn.dataset.tool));
  });
  document.getElementById("cancelPlacementBtn").addEventListener("click", () => setActiveTool("select"));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.activeTool !== "select") setActiveTool("select");
      else closeInspector();
    }
  });

  document.getElementById("closeInspectorBtn").addEventListener("click", closeInspector);

  document.querySelectorAll("#statusFilterGrid .status-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeFilter = btn.dataset.filter;
      document
        .querySelectorAll("#statusFilterGrid .status-chip")
        .forEach((b) => b.classList.toggle("active", b === btn));
      if (state.activeFilter === "notes") switchSidebarTab("notes");
      else if (state.activeTab === "notes" && state.activeFilter !== "all") switchSidebarTab("kiosks");
      renderMarkers();
      renderPinLists();
    });
  });

  document.querySelectorAll(".sidebar-tabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchSidebarTab(btn.dataset.tab));
  });

  document.getElementById("dimMapToggle").addEventListener("change", (e) => {
    document.getElementById("map").classList.toggle("dim-tiles", e.target.checked);
  });

  document.getElementById("showLabelsToggle").addEventListener("change", (e) => {
    state.showLabels = e.target.checked;
    renderMarkers();
  });

  document.getElementById("showNotesToggle").addEventListener("change", (e) => {
    state.showNotes = e.target.checked;
    renderMarkers();
  });

  document.getElementById("refreshCloudBtn").addEventListener("click", async () => {
    await fetchPinsFromBackend();
    renderMarkers();
    updateStatsAndLists();
    showToast("ดึงข้อมูลล่าสุดจากคลาวด์แล้ว");
  });

  document.getElementById("exportCsvBtn").addEventListener("click", exportCsv);
  document.getElementById("exportJsonBtn").addEventListener("click", exportJson);
  document.getElementById("importJsonInput").addEventListener("change", (e) => {
    if (e.target.files && e.target.files[0]) importJsonFile(e.target.files[0]);
    e.target.value = "";
  });

  document.getElementById("fitMapBtn").addEventListener("click", () => {
    const sw = pxToLatLng(0, state.mapInfo.height);
    const ne = pxToLatLng(state.mapInfo.width, 0);
    map.fitBounds(L.latLngBounds(sw, ne));
  });

  document.getElementById("fitPinsBtn").addEventListener("click", () => {
    if (!state.pins.length) {
      showToast("ยังไม่มีหมุดที่ปักไว้บนแผนที่");
      return;
    }
    const latlngs = state.pins.map((p) => pxToLatLng(p.x, p.y));
    map.fitBounds(L.latLngBounds(latlngs).pad(0.25), { maxZoom: 4.5 });
  });

  setupSearch();
}

function switchSidebarTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll(".sidebar-tabs .tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });
  document.getElementById("tabListContent").classList.toggle("hidden", tab === "tools");
  document.getElementById("tabToolsContent").classList.toggle("hidden", tab !== "tools");
  renderPinLists();
}

async function boot() {
  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    savedTheme = "light";
  }
  applyTheme(savedTheme, false);
  wireUI();
  await Promise.all([initMap(), initBackend()]);
  await fetchPinsFromBackend();
  renderMarkers();
  updateStatsAndLists();

  // Check if URL forces read-only view (?view=1)
  const qs = new URLSearchParams(window.location.search);
  if (qs.get("view") === "1") {
    document.getElementById("modeToggleBtn").title = "โหมดดูอย่างเดียว (ลิงก์แชร์)";
  }

  // Periodic background refresh when viewing so shared viewers stay up to date
  setInterval(async () => {
    if (!state.cloudEnabled || state.isEditMode) return;
    await fetchPinsFromBackend();
    renderMarkers();
    updateStatsAndLists();
  }, 20000);
}

boot().catch((err) => {
  console.error(err);
  showToast("เกิดข้อผิดพลาดในการโหลดแผนที่: " + err.message, 5000);
});
