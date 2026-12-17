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
  logout: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  close: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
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
const ADMIN_TOKEN_KEY = "rhythm_park_admin_token";

function loadAdminToken() {
  try {
    return localStorage.getItem(ADMIN_TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

const state = {
  mapInfo: null,
  searchLabels: [],
  pins: [],
  selectedId: null,
  detailPinId: null,
  editingPinId: null,
  draggingPinId: null,
  isEditMode: false,
  isAdmin: false,
  theme: "light",
  activeTool: "select", // 'select' | 'kiosk' | 'note'
  activeFilter: "all", // 'all' | 'installed' | 'pending' | 'unavailable' | 'issue' | 'notes'
  activeTab: "kiosks", // 'kiosks' | 'notes' | 'tools'
  showLabels: true,
  showNotes: true,
  cloudEnabled: false,
  editProtected: true,
  adminToken: loadAdminToken(),
  markersById: new Map(),
  clusterMarkers: [],
  clusterPickerPins: null,
  clusterPickerLatLng: null,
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

async function copyTextToClipboard(text, successMsg, triggerBtn = null) {
  const val = String(text ?? "").trim();
  if (!val) return;
  let copied = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(val);
      copied = true;
    }
  } catch {
    copied = false;
  }
  if (!copied) {
    try {
      const ta = document.createElement("textarea");
      ta.value = val;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand("copy");
      document.body.removeChild(ta);
    } catch {
      copied = false;
    }
  }
  if (copied) {
    showToast(successMsg || "คัดลอกแล้ว", 2200, "success");
    if (triggerBtn) {
      triggerBtn.classList.add("is-copied");
      triggerBtn.innerHTML = `${ICONS.check}<span>แล้ว</span>`;
      clearTimeout(triggerBtn._copyTimer);
      triggerBtn._copyTimer = setTimeout(() => {
        if (!document.body.contains(triggerBtn)) return;
        triggerBtn.classList.remove("is-copied");
        triggerBtn.innerHTML = `${ICONS.copy}<span>คัดลอก</span>`;
      }, 1400);
    }
  } else {
    prompt("คัดลอกข้อความด้านล่าง:", val);
  }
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

function syncAdminVisibility() {
  document.querySelectorAll(".admin-only").forEach((el) => {
    el.classList.toggle("hidden", !state.isAdmin);
  });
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
  if (state.adminToken) headers["X-Admin-Token"] = state.adminToken;
  return headers;
}

async function initBackend() {
  const badge = document.getElementById("syncBadge");
  const syncText = document.getElementById("syncText") || badge;
  try {
    const res = await fetch("/api/health", {
      cache: "no-store",
      headers: apiHeaders(),
    });
    if (!res.ok) throw new Error("Health check failed");
    const data = await res.json();
    state.cloudEnabled = Boolean(data.ok);
    state.editProtected = Boolean(data.editProtected);
    state.isAdmin = Boolean(data.isAdmin);

    if (!state.isAdmin && state.adminToken) {
      state.adminToken = "";
      try {
        localStorage.removeItem(ADMIN_TOKEN_KEY);
      } catch {
        // ignore storage errors
      }
    }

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
    state.isAdmin = false;
    syncText.textContent = "โหมดบันทึกในเครื่อง";
    badge.classList.add("local");
    badge.classList.remove("synced");
  }
  syncAdminVisibility();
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
      state.isAdmin = false;
      state.adminToken = "";
      try {
        localStorage.removeItem(ADMIN_TOKEN_KEY);
      } catch {
        // ignore
      }
      syncAdminVisibility();
      showToast("กรุณาเข้าสู่ระบบด้วยเบอร์โทรของคุณ ไอเดีย 24Charge ก่อนแก้ไขหมุด", 3200, "error");
      await toggleEditMode(false);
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

async function persistGuestKioskUpdate(pin) {
  saveLocalCache();
  if (!state.cloudEnabled) return { ok: true, pin };

  try {
    const res = await fetch(`/api/pins/${encodeURIComponent(pin.id)}/field-update`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        machineNo: pin.machineNo || "",
        status: pin.status || "pending",
        notes: pin.notes || "",
      }),
    });
    const data = await res.json();
    if (res.ok && data.ok && data.pin) {
      const idx = state.pins.findIndex((p) => p.id === data.pin.id);
      if (idx >= 0) state.pins[idx] = data.pin;
      saveLocalCache();
      return { ok: true, pin: data.pin };
    }
    showToast(data.error || "บันทึกข้อมูลไม่สำเร็จ", 3200, "error");
    return { ok: false, pin };
  } catch (err) {
    console.error(err);
    showToast("เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ", 3200, "error");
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
      showToast("กรุณาเข้าสู่ระบบเพื่อลบหมุด", 3200, "error");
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

  map.on("zoom zoomend", updateZoomReadout);
  map.on("zoomend", renderMarkers);
  map.on("move zoom moveend zoomend resize", () => {
    positionPinDetailCard();
    positionClusterPicker();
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
// Marker Rendering, Clustering, Focus & Top Detail Card
// ======================================================
function buildKioskIcon(pin) {
  const selectedClass = pin.id === state.selectedId ? "is-selected" : "";
  const detailOpenClass = pin.id === state.detailPinId ? "has-detail-open" : "";
  const machineNo = escapeHtml((pin.machineNo || "").trim() || "ยังไม่ระบุ");
  const showFloatingTag = state.showLabels || pin.id === state.selectedId;
  const tagHtml = showFloatingTag
    ? `<div class="kiosk-floating-tag">${machineNo}</div>`
    : "";

  return L.divIcon({
    className: "kiosk-marker-wrapper",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    html: `
      <div class="kiosk-pin-root">
        <span class="kiosk-ripple"></span>
        <span class="kiosk-ripple kiosk-ripple-2"></span>
        <div class="kiosk-pin status-${escapeHtml(pin.status || "pending")} ${selectedClass} ${detailOpenClass}">
          <div class="kiosk-pin-head">
            <span>${ICONS.bolt}</span>
          </div>
          ${tagHtml}
        </div>
      </div>
    `,
  });
}

function buildNoteIcon(pin) {
  const cat = NOTE_CATEGORIES[pin.category] || NOTE_CATEGORIES.general;
  const selectedClass = pin.id === state.selectedId ? "is-selected" : "";
  const detailOpenClass = pin.id === state.detailPinId ? "has-detail-open" : "";
  const title = escapeHtml(pin.title || "หมายเหตุ");
  const labelHtml = state.showLabels || pin.id === state.selectedId
    ? `<div class="note-pin-label">${title}</div>`
    : "";

  return L.divIcon({
    className: "note-marker-wrapper",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    html: `
      <div class="note-pin ${selectedClass} ${detailOpenClass}">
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

const CLUSTER_RADIUS_PX = 26;

function computeClusters(pins, zoom) {
  if (!map || !state.mapInfo || !pins.length) return [];
  const noClusterZoom = state.mapInfo.maxNativeZoom + 1; // 200% (Lv 6.0)
  if (zoom >= noClusterZoom - 0.01) {
    return pins.map((pin) => ({ members: [pin], x: pin.x, y: pin.y }));
  }
  const radius = CLUSTER_RADIUS_PX;
  const pts = pins.map((pin) => {
    const sp = map.project(pxToLatLng(pin.x, pin.y), zoom);
    return { pin, sx: sp.x, sy: sp.y };
  });

  const used = new Set();
  const clusters = [];

  for (let i = 0; i < pts.length; i++) {
    if (used.has(i)) continue;
    used.add(i);
    const group = [pts[i]];
    let cx = pts[i].sx;
    let cy = pts[i].sy;

    let changed = true;
    while (changed) {
      changed = false;
      for (let j = 0; j < pts.length; j++) {
        if (used.has(j)) continue;
        if (Math.hypot(pts[j].sx - cx, pts[j].sy - cy) <= radius) {
          used.add(j);
          group.push(pts[j]);
          cx = group.reduce((s, item) => s + item.sx, 0) / group.length;
          cy = group.reduce((s, item) => s + item.sy, 0) / group.length;
          changed = true;
        }
      }
    }

    const members = group.map((g) => g.pin);
    const meanX = members.reduce((s, m) => s + Number(m.x || 0), 0) / members.length;
    const meanY = members.reduce((s, m) => s + Number(m.y || 0), 0) / members.length;
    clusters.push({ members, x: meanX, y: meanY });
  }

  return clusters;
}

function buildClusterIcon(members) {
  const kiosks = members.filter((p) => p.kind === "kiosk");
  let cls = "cluster-note";
  let includeRipple = false;
  if (kiosks.length > 0) {
    includeRipple = true;
    if (kiosks.some((k) => k.status === "issue")) {
      cls = "cluster-issue";
    } else {
      const statuses = new Set(kiosks.map((k) => k.status || "pending"));
      cls = statuses.size === 1 ? `cluster-${[...statuses][0]}` : "cluster-mixed";
    }
  }

  const rippleHtml = includeRipple
    ? '<span class="kiosk-ripple"></span><span class="kiosk-ripple kiosk-ripple-2"></span>'
    : "";

  return L.divIcon({
    className: "cluster-marker-wrapper",
    iconSize: [38, 38],
    iconAnchor: [19, 19],
    html: `
      <div class="cluster-pin-root" data-cluster-count="${members.length}" title="${members.length} หมุดซ้อนกัน — คลิกเพื่อขยายดู">
        ${rippleHtml}
        <div class="cluster-pin ${cls}">
          <div class="cluster-pin-head">
            <span>${members.length}</span>
          </div>
        </div>
      </div>
    `,
  });
}

function handleClusterClick(cluster) {
  closePinDetailCard();
  closeInspector();
  closeClusterPicker();

  const members = cluster.members;
  const xs = members.map((p) => Number(p.x || 0));
  const ys = members.map((p) => Number(p.y || 0));
  const spanPx = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  const centerLatLng = pxToLatLng(cluster.x, cluster.y);

  if (spanPx < 8 || map.getZoom() >= state.mapInfo.maxZoom - 0.1) {
    openClusterPicker(members, centerLatLng);
    return;
  }

  if (spanPx <= 90) {
    const noClusterZoom = state.mapInfo.maxNativeZoom + 1;
    const neededZoom = state.mapInfo.maxNativeZoom + Math.ceil(Math.log2(40 / Math.max(spanPx, 10)) * 4) / 4;
    const targetZoom = Math.min(state.mapInfo.maxZoom, Math.max(noClusterZoom, map.getZoom() + 1.5, neededZoom));
    map.flyTo(centerLatLng, targetZoom, { duration: 0.45 });
    return;
  }

  const bounds = L.latLngBounds(members.map((p) => pxToLatLng(p.x, p.y))).pad(0.45);
  const fitZoom = map.getBoundsZoom(bounds, false, L.point(90, 90));
  if (fitZoom <= map.getZoom() + 0.25) {
    map.flyTo(centerLatLng, Math.min(state.mapInfo.maxZoom, map.getZoom() + 1.5), { duration: 0.45 });
  } else {
    map.flyToBounds(bounds, {
      maxZoom: state.mapInfo.maxNativeZoom,
      padding: [90, 90],
      duration: 0.45,
    });
  }
}

function renderMarkers() {
  if (!map || !state.mapInfo) return;
  const canDrag = state.isEditMode && state.isAdmin;

  for (const cm of state.clusterMarkers) {
    map.removeLayer(cm);
  }
  state.clusterMarkers = [];

  const visiblePins = state.pins.filter((p) => isPinVisible(p));
  const alwaysIndividual = [];
  const clusterable = [];
  for (const pin of visiblePins) {
    if (pin.id === state.selectedId || pin.id === state.draggingPinId) {
      alwaysIndividual.push(pin);
    } else {
      clusterable.push(pin);
    }
  }

  const groups = computeClusters(clusterable, map.getZoom());
  const individualPins = [...alwaysIndividual];

  for (const group of groups) {
    if (group.members.length === 1) {
      individualPins.push(group.members[0]);
      continue;
    }
    const clusterMarker = L.marker(pxToLatLng(group.x, group.y), {
      icon: buildClusterIcon(group.members),
      zIndexOffset: 500,
    });
    clusterMarker.on("click", (e) => {
      L.DomEvent.stopPropagation(e);
      handleClusterClick(group);
    });
    clusterMarker.addTo(map);
    state.clusterMarkers.push(clusterMarker);
  }

  const individualIds = new Set(individualPins.map((p) => p.id));
  for (const [id, marker] of state.markersById.entries()) {
    if (!individualIds.has(id)) {
      map.removeLayer(marker);
      state.markersById.delete(id);
    }
  }

  for (const pin of individualPins) {
    const latlng = pxToLatLng(pin.x, pin.y);
    const icon = pin.kind === "note" ? buildNoteIcon(pin) : buildKioskIcon(pin);

    let marker = state.markersById.get(pin.id);
    if (!marker) {
      marker = L.marker(latlng, {
        icon,
        draggable: canDrag,
        zIndexOffset: pin.id === state.selectedId ? 900 : pin.kind === "kiosk" ? 300 : 100,
      });

      marker.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        selectPin(pin.id);
      });

      marker.on("dragstart", () => {
        state.draggingPinId = pin.id;
      });

      marker.on("drag", () => {
        const px = latLngToPx(marker.getLatLng());
        pin.x = px.x;
        pin.y = px.y;
        if (pin.id === state.detailPinId) {
          positionPinDetailCard();
        }
      });

      marker.on("dragend", async () => {
        state.draggingPinId = null;
        const px = latLngToPx(marker.getLatLng());
        pin.x = px.x;
        pin.y = px.y;
        const res = await persistPin(pin);
        if (res && res.ok) {
          showToast("อัปเดตตำแหน่งแล้ว", 2400, "success");
          renderMarkers();
          renderPinLists();
        }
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
        if (canDrag) marker.dragging.enable();
        else marker.dragging.disable();
      }
    }
  }
}

function updateSinglePinMarker(pin) {
  const marker = state.markersById.get(pin.id);
  if (marker) {
    marker.setLatLng(pxToLatLng(pin.x, pin.y));
    marker.setIcon(pin.kind === "note" ? buildNoteIcon(pin) : buildKioskIcon(pin));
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
  if (!state.isEditMode || !state.isAdmin || state.activeTool === "select") {
    if (state.selectedId || state.detailPinId || state.editingPinId || state.clusterPickerLatLng) {
      closeAllPinOverlays();
    }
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
      zone: findNearestMapZone(x, y),
      notes: "",
      x,
      y,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    state.pins.push(newKiosk);
    setActiveTool("select");
    const res = await persistPin(newKiosk);
    if (res && res.ok) {
      openPinEditor(newKiosk.id);
      updateStatsAndLists();
      showToast(`วางตู้ ${newKiosk.machineNo} แล้ว`, 2600, "success");
    }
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
    const res = await persistPin(newNote);
    if (res && res.ok) {
      openPinEditor(newNote.id);
      updateStatsAndLists();
      showToast("ปักหมุดหมายเหตุแล้ว", 2600, "success");
    }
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

function isDesktopSidebarOpen() {
  const sidebar = document.getElementById("sidebar");
  return window.innerWidth > 820 && sidebar && !sidebar.classList.contains("collapsed");
}

function focusPinForDetail(pin) {
  const targetZoom = state.mapInfo.maxNativeZoom;
  const mapSize = map.getSize();
  const dx = isDesktopSidebarOpen() ? 166 : 0;
  const dy = Math.round(Math.min(155, Math.max(100, mapSize.y * 0.16)));
  const pinPoint = map.project(pxToLatLng(pin.x, pin.y), targetZoom);
  const centerLatLng = map.unproject(L.point(pinPoint.x - dx, pinPoint.y - dy), targetZoom);
  map.flyTo(centerLatLng, targetZoom, { duration: 0.5, easeLinearity: 0.25 });
}

function positionFloatingBox(boxEl, latlng, offsetY = 40) {
  if (!boxEl || !latlng || !map) return;
  const pt = map.latLngToContainerPoint(latlng);
  const viewW = window.innerWidth;
  const viewH = window.innerHeight;
  const boxW = boxEl.offsetWidth || Math.min(320, viewW - 24);
  const boxH = boxEl.offsetHeight || 220;

  if (pt.x < -80 || pt.x > viewW + 80 || pt.y < -80 || pt.y > viewH + 80) {
    boxEl.classList.add("card-hidden-offscreen");
    return;
  }
  boxEl.classList.remove("card-hidden-offscreen");

  const minLeft = (isDesktopSidebarOpen() ? 344 : 12) + boxW / 2;
  const maxLeft = viewW - 12 - boxW / 2;
  const clampedLeft = maxLeft >= minLeft
    ? Math.max(minLeft, Math.min(maxLeft, pt.x))
    : viewW / 2;
  const desiredTop = Math.max(boxH + 12, pt.y - offsetY);

  boxEl.style.left = `${Math.round(clampedLeft)}px`;
  boxEl.style.top = `${Math.round(desiredTop)}px`;

  const arrow = boxEl.querySelector(".pin-detail-arrow");
  if (arrow) {
    const deltaX = pt.x - clampedLeft;
    const arrowLeft = Math.max(20, Math.min(boxW - 20, boxW / 2 + deltaX));
    arrow.style.left = `${Math.round(arrowLeft)}px`;
  }
}

function positionPinDetailCard() {
  if (!state.detailPinId) return;
  const card = document.getElementById("pinDetailCard");
  const pin = state.pins.find((p) => p.id === state.detailPinId);
  if (!pin) {
    closePinDetailCard();
    return;
  }
  positionFloatingBox(card, pxToLatLng(pin.x, pin.y), 40);
}

function closePinDetailCard() {
  state.detailPinId = null;
  const card = document.getElementById("pinDetailCard");
  if (card) {
    card.classList.add("hidden");
    card.classList.remove("card-hidden-offscreen");
  }
}

function renderPinDetailCard() {
  const card = document.getElementById("pinDetailCard");
  if (!card) return;
  const pin = state.pins.find((p) => p.id === state.detailPinId);
  if (!pin) {
    closePinDetailCard();
    return;
  }

  let badgeHtml = "";
  let badgeBg = "";
  let badgeColor = "";
  let titleText = "";
  let editBtnHtml = "";

  if (pin.kind === "kiosk") {
    const st = STATUS_META[pin.status] || STATUS_META.pending;
    badgeHtml = `${st.icon}<span>${escapeHtml(st.label)}</span>`;
    badgeBg = st.bg;
    badgeColor = st.color;
    titleText = `หมายเลขเครื่อง: ${(pin.machineNo || "").trim() || "ยังไม่ระบุ"}`;
    editBtnHtml = `<button type="button" id="detailEditBtn" class="primary-btn">${ICONS.edit} แก้ไขข้อมูลตู้</button>`;
  } else {
    const cat = NOTE_CATEGORIES[pin.category] || NOTE_CATEGORIES.general;
    badgeHtml = `${cat.icon}<span>${escapeHtml(cat.label)}</span>`;
    badgeBg = "var(--note-badge-bg)";
    badgeColor = "var(--note-badge-text)";
    titleText = pin.title || "หมายเหตุ";
    if (state.isAdmin) {
      editBtnHtml = `<button type="button" id="detailEditBtn" class="primary-btn">${ICONS.edit} แก้ไขหมายเหตุ</button>`;
    }
  }

  const rawMachineNo = pin.kind === "kiosk" ? (pin.machineNo || "").trim() : "";
  const rawZone = (pin.zone || "").trim();
  const titleBlockHtml =
    pin.kind === "kiosk"
      ? `
      <div class="detail-title-row">
        <h4 class="detail-title">${escapeHtml(titleText)}</h4>
        ${rawMachineNo ? `<button type="button" id="copyDetailMachineBtn" class="copy-inline-btn" title="คัดลอกหมายเลขเครื่อง" aria-label="คัดลอกหมายเลขเครื่อง">${ICONS.copy}<span>คัดลอก</span></button>` : ""}
      </div>`
      : `<h4 class="detail-title">${escapeHtml(titleText)}</h4>`;

  const notesText = (pin.notes || "").trim();
  const notesHtml = notesText
    ? `<div class="detail-notes">${escapeHtml(notesText)}</div>`
    : "";
  const actionsHtml = editBtnHtml
    ? `<div class="detail-actions">${editBtnHtml}</div>`
    : "";

  card.innerHTML = `
    <div class="detail-head">
      <span class="detail-badge" style="background:${badgeBg};color:${badgeColor};">${badgeHtml}</span>
      <button type="button" id="closeDetailCardBtn" class="icon-btn detail-close-btn" title="ปิดรายละเอียด" aria-label="ปิดรายละเอียด">${ICONS.close}</button>
    </div>
    ${titleBlockHtml}
    <div class="detail-meta-list">
      <div class="detail-meta-row">
        <span class="detail-meta-label">โซนใกล้เคียง</span>
        <div class="detail-meta-val-wrap">
          <span class="detail-meta-val">${escapeHtml(rawZone || "-")}</span>
          ${rawZone ? `<button type="button" id="copyDetailZoneBtn" class="copy-inline-btn" title="คัดลอกโซนใกล้เคียง" aria-label="คัดลอกโซนใกล้เคียง">${ICONS.copy}<span>คัดลอก</span></button>` : ""}
        </div>
      </div>
      <div class="detail-meta-row">
        <span class="detail-meta-label">อัปเดตล่าสุด</span>
        <span class="detail-meta-val">${escapeHtml(formatDateTime(pin.updatedAt))}</span>
      </div>
    </div>
    ${notesHtml}
    ${actionsHtml}
    <div class="pin-detail-arrow"></div>
  `;

  card.classList.remove("hidden");

  document.getElementById("closeDetailCardBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    closeAllPinOverlays();
  });

  document.getElementById("copyDetailMachineBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    copyTextToClipboard(rawMachineNo, `คัดลอกหมายเลขเครื่อง ${rawMachineNo} แล้ว`, e.currentTarget);
  });

  document.getElementById("copyDetailZoneBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    copyTextToClipboard(rawZone, `คัดลอกโซน ${rawZone} แล้ว`, e.currentTarget);
  });

  document.getElementById("detailEditBtn")?.addEventListener("click", async (e) => {
    e.stopPropagation();
    if (pin.kind === "note") {
      if (!state.isAdmin) return;
      if (!state.isEditMode) {
        await toggleEditMode(true);
      }
    }
    openPinEditor(pin.id);
  });

  positionPinDetailCard();
}

function positionClusterPicker() {
  if (!state.clusterPickerLatLng) return;
  const el = document.getElementById("clusterPicker");
  positionFloatingBox(el, state.clusterPickerLatLng, 44);
}

function closeClusterPicker() {
  state.clusterPickerPins = null;
  state.clusterPickerLatLng = null;
  const el = document.getElementById("clusterPicker");
  if (el) {
    el.classList.add("hidden");
    el.classList.remove("card-hidden-offscreen");
  }
}

function openClusterPicker(members, latlng) {
  state.clusterPickerPins = members;
  state.clusterPickerLatLng = latlng;
  const el = document.getElementById("clusterPicker");
  if (!el) return;

  const rowsHtml = members
    .map((p) => {
      if (p.kind === "kiosk") {
        const st = STATUS_META[p.status] || STATUS_META.pending;
        const title = escapeHtml((p.machineNo || "").trim() || "ยังไม่ระบุ");
        const sub = escapeHtml([st.label, p.zone].filter(Boolean).join(" · "));
        return `
          <button type="button" class="cluster-picker-item" data-pick-id="${escapeHtml(p.id)}">
            <span class="cluster-picker-dot" style="background:${st.color};"></span>
            <div class="cluster-picker-info">
              <div class="cluster-picker-title">ตู้ ${title}</div>
              <div class="cluster-picker-sub">${sub}</div>
            </div>
          </button>`;
      }
      const cat = NOTE_CATEGORIES[p.category] || NOTE_CATEGORIES.general;
      const title = escapeHtml(p.title || "หมายเหตุ");
      const sub = escapeHtml([cat.label, p.zone].filter(Boolean).join(" · "));
      return `
        <button type="button" class="cluster-picker-item" data-pick-id="${escapeHtml(p.id)}">
          <span class="cluster-picker-dot" style="background:${cat.color};"></span>
          <div class="cluster-picker-info">
            <div class="cluster-picker-title">${title}</div>
            <div class="cluster-picker-sub">${sub}</div>
          </div>
        </button>`;
    })
    .join("");

  el.innerHTML = `
    <div class="cluster-picker-head">
      <span>พบ ${members.length} หมุดซ้อนกัน ณ จุดนี้</span>
      <button type="button" id="closeClusterPickerBtn" class="icon-btn detail-close-btn" aria-label="ปิดรายการ">${ICONS.close}</button>
    </div>
    <div class="cluster-picker-list">${rowsHtml}</div>
    <div class="pin-detail-arrow"></div>
  `;
  el.classList.remove("hidden");

  document.getElementById("closeClusterPickerBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    closeClusterPicker();
  });
  el.querySelectorAll("[data-pick-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const targetId = btn.dataset.pickId;
      closeClusterPicker();
      selectPin(targetId, { focus: true });
    });
  });

  positionClusterPicker();
}

function selectPin(id, { focus = true } = {}) {
  const pin = state.pins.find((p) => p.id === id);
  if (!pin) return;

  if (window.innerWidth <= 820) {
    const sidebar = document.getElementById("sidebar");
    if (sidebar && !sidebar.classList.contains("collapsed")) {
      sidebar.classList.add("collapsed");
      document.body.classList.add("sidebar-collapsed");
    }
  }

  closeClusterPicker();
  state.editingPinId = null;
  document.getElementById("inspector").classList.add("hidden");
  document.getElementById("inspectorFooter")?.classList.add("hidden");
  document.body.classList.remove("inspector-open");

  state.selectedId = id;
  state.detailPinId = id;

  if (focus) focusPinForDetail(pin);
  renderMarkers();
  renderPinLists();
  renderPinDetailCard();
}

function openPinEditor(id) {
  const pin = state.pins.find((p) => p.id === id);
  if (!pin) return;
  closeClusterPicker();
  closePinDetailCard();
  state.selectedId = id;
  state.editingPinId = id;
  renderMarkers();
  renderPinLists();
  renderInspector();
}

function closeInspector() {
  state.editingPinId = null;
  document.getElementById("inspector").classList.add("hidden");
  document.getElementById("inspectorFooter")?.classList.add("hidden");
  document.body.classList.remove("inspector-open");
  if (!state.detailPinId) {
    state.selectedId = null;
  }
  renderMarkers();
  renderPinLists();
}

function closeAllPinOverlays() {
  state.selectedId = null;
  state.detailPinId = null;
  state.editingPinId = null;
  closePinDetailCard();
  closeClusterPicker();
  document.getElementById("inspector").classList.add("hidden");
  document.getElementById("inspectorFooter")?.classList.add("hidden");
  document.body.classList.remove("inspector-open");
  renderMarkers();
  renderPinLists();
}

// ======================================================
// Inspector Panel (Two-Tier: Guest Field Editor vs Admin Editor)
// ======================================================
function renderInspector() {
  const panel = document.getElementById("inspector");
  const body = document.getElementById("inspectorBody");
  const footer = document.getElementById("inspectorFooter");
  const badge = document.getElementById("inspectorBadge");
  const titleEl = document.getElementById("inspectorTitle");

  const pin = state.pins.find((p) => p.id === state.editingPinId);
  if (!pin) {
    panel.classList.add("hidden");
    if (footer) {
      footer.classList.add("hidden");
      footer.innerHTML = "";
    }
    document.body.classList.remove("inspector-open");
    return;
  }

  panel.classList.remove("hidden");
  document.body.classList.add("inspector-open");

  if (pin.kind === "kiosk") {
    const st = STATUS_META[pin.status] || STATUS_META.pending;
    const isFullAdmin = state.isEditMode && state.isAdmin;

    badge.textContent = "24charge Kiosk";
    badge.style.background = st.bg;
    badge.style.color = st.color;
    titleEl.textContent = `ตู้เช่า ${pin.machineNo || "-"}`;

    const rawZone = (pin.zone || "").trim();
    const zoneFieldHtml = isFullAdmin
      ? `
      <div class="field">
        <label for="fZone">โซน / จุดอ้างอิง</label>
        <div class="zone-input-row">
          <input type="text" id="fZone" value="${escapeHtml(pin.zone || "")}" placeholder="เช่น stereoBLOOM / kineticFIELD" />
          <button type="button" id="detectZoneBtn" class="icon-btn" title="ดึงจุดอ้างอิงจากโลเคชั่นใหญ่ใกล้เคียง" aria-label="ดึงจุดอ้างอิงจากโลเคชั่นใหญ่ใกล้เคียง">${ICONS.locate}</button>
        </div>
      </div>`
      : `
      <div class="field">
        <label>โซนใกล้เคียง <span class="label-hint">(เฉพาะผู้ดูแลแก้ไขได้)</span></label>
        <div class="readonly-field-row">
          <div class="readonly-field-value ${rawZone ? "is-clickable" : ""}" id="fZoneReadonly" ${rawZone ? 'title="กดเพื่อคัดลอกโซนใกล้เคียง"' : ""}>${escapeHtml(rawZone || "ยังไม่ระบุโซน")}</div>
          ${rawZone ? `<button type="button" id="copyInspectorZoneBtn" class="copy-inline-btn" title="คัดลอกโซนใกล้เคียง" aria-label="คัดลอกโซนใกล้เคียง">${ICONS.copy}<span>คัดลอก</span></button>` : ""}
        </div>
      </div>`;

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

      ${zoneFieldHtml}

      <div class="field">
        <label for="fNotes">รายละเอียดเพิ่มเติม / ปัญหาที่พบ</label>
        <textarea id="fNotes" rows="3" placeholder="เช่น รอเดินสายไฟ, วางใกล้เสาไฟโซน VIP, เครื่องหน้าจอดับ...">${escapeHtml(pin.notes || "")}</textarea>
      </div>
    `;

    if (footer) {
      footer.innerHTML = isFullAdmin
        ? `
          <button type="button" id="deletePinBtn" class="danger-btn">${ICONS.trash} ลบ</button>
          <button type="button" id="savePinBtn" class="primary-btn">${ICONS.save} บันทึกข้อมูล</button>
        `
        : `
          <button type="button" id="savePinBtn" class="primary-btn">${ICONS.save} บันทึกข้อมูล</button>
        `;
      footer.classList.remove("hidden");
    }

    bindKioskEditorEvents(pin, isFullAdmin);
  } else {
    // Note Pin Inspector
    const cat = NOTE_CATEGORIES[pin.category] || NOTE_CATEGORIES.general;
    const isFullAdmin = state.isEditMode && state.isAdmin;

    badge.innerHTML = `<span style="display:inline-flex;align-items:center;gap:5px;">${cat.icon} ${escapeHtml(cat.label)}</span>`;
    badge.style.background = "var(--note-badge-bg)";
    badge.style.color = "var(--note-badge-text)";
    titleEl.textContent = pin.title || "หมายเหตุบนแผนที่";

    if (!isFullAdmin) {
      const editBtnHtml = state.isAdmin
        ? `<button id="switchToEditFromInspector" class="primary-btn" style="width:100%;">${ICONS.edit} แก้ไขหมายเหตุนี้</button>`
        : "";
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
        ${editBtnHtml}
      `;
      if (footer) {
        footer.classList.add("hidden");
        footer.innerHTML = "";
      }
      const switchBtn = document.getElementById("switchToEditFromInspector");
      if (switchBtn) {
        switchBtn.addEventListener("click", () => toggleEditMode(true));
      }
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
    `;

    if (footer) {
      footer.innerHTML = `
        <button type="button" id="deletePinBtn" class="danger-btn">${ICONS.trash} ลบ</button>
        <button type="button" id="savePinBtn" class="primary-btn">${ICONS.save} บันทึกหมายเหตุ</button>
      `;
      footer.classList.remove("hidden");
    }

    bindNoteEditorEvents(pin);
  }
}

function scheduleAutoSave(pin) {
  const prev = state.saveTimers.get(pin.id);
  if (prev) clearTimeout(prev);
  const t = setTimeout(async () => {
    state.saveTimers.delete(pin.id);
    const isFullAdmin = state.isEditMode && state.isAdmin;
    if (isFullAdmin) {
      await persistPin(pin);
    } else if (pin.kind === "kiosk") {
      await persistGuestKioskUpdate(pin);
    }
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

function bindKioskEditorEvents(pin, isFullAdmin) {
  const machineInput = document.getElementById("fMachineNo");
  const zoneInput = document.getElementById("fZone");
  const notesInput = document.getElementById("fNotes");

  const saveChanges = async () => {
    return isFullAdmin ? persistPin(pin) : persistGuestKioskUpdate(pin);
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
      flushSaveTimer(pin.id);
      const res = await saveChanges();
      if (res && res.ok) {
        updateStatsAndLists();
      }
    });
  });

  if (zoneInput) {
    zoneInput.addEventListener("input", () => {
      pin.zone = zoneInput.value;
      scheduleAutoSave(pin);
    });
  }

  const detectZoneBtn = document.getElementById("detectZoneBtn");
  if (detectZoneBtn && zoneInput) {
    detectZoneBtn.addEventListener("click", () => {
      const detected = findNearestMapZone(pin.x, pin.y);
      zoneInput.value = detected;
      pin.zone = detected;
      scheduleAutoSave(pin);
      if (detected) showToast(`จุดอ้างอิงใกล้เคียง: ${detected}`, 2000);
    });
  }

  const copyInspectorZoneBtn = document.getElementById("copyInspectorZoneBtn");
  const readonlyZoneEl = document.getElementById("fZoneReadonly");
  const rawZone = (pin.zone || "").trim();
  if (rawZone) {
    if (copyInspectorZoneBtn) {
      copyInspectorZoneBtn.addEventListener("click", () => {
        copyTextToClipboard(rawZone, `คัดลอกโซน ${rawZone} แล้ว`, copyInspectorZoneBtn);
      });
    }
    if (readonlyZoneEl) {
      readonlyZoneEl.addEventListener("click", () => {
        copyTextToClipboard(rawZone, `คัดลอกโซน ${rawZone} แล้ว`, copyInspectorZoneBtn);
      });
    }
  }

  notesInput.addEventListener("input", () => {
    pin.notes = notesInput.value;
    scheduleAutoSave(pin);
  });

  document.getElementById("savePinBtn").addEventListener("click", async (e) => {
    const saveBtn = e.currentTarget;
    pin.machineNo = machineInput.value;
    pin.notes = notesInput.value;
    if (zoneInput) pin.zone = zoneInput.value;
    flushSaveTimer(pin.id);
    saveBtn.disabled = true;
    saveBtn.textContent = "กำลังบันทึก...";
    const res = await saveChanges();
    saveBtn.disabled = false;
    if (res && res.ok) {
      updateSinglePinMarker(pin);
      updateStatsAndLists();
      showToast(`บันทึกตู้ ${pin.machineNo || ""} เรียบร้อยแล้ว`, 3200, "success");
      closeInspector();
    } else {
      saveBtn.innerHTML = `${ICONS.save} บันทึกข้อมูล`;
      showToast("บันทึกข้อมูลไม่สำเร็จ กรุณาลองใหม่", 3200, "error");
    }
  });

  const deleteBtn = document.getElementById("deletePinBtn");
  if (deleteBtn) {
    deleteBtn.addEventListener("click", async () => {
      if (!confirm(`ต้องการลบตู้ ${pin.machineNo || "นี้"} ออกจากแผนที่ใช่ไหม?`)) return;
      state.pins = state.pins.filter((p) => p.id !== pin.id);
      const ok = await deletePinFromBackend(pin.id);
      if (ok) {
        closeAllPinOverlays();
        updateStatsAndLists();
        showToast("ลบหมุดแล้ว");
      }
    });
  }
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
    pin.category = catSel.value;
    pin.title = titleIn.value;
    pin.zone = zoneIn.value;
    pin.notes = notesIn.value;
    flushSaveTimer(pin.id);
    saveBtn.disabled = true;
    saveBtn.textContent = "กำลังบันทึก...";
    const res = await persistPin(pin);
    saveBtn.disabled = false;
    if (res && res.ok) {
      updateSinglePinMarker(pin);
      updateStatsAndLists();
      showToast("บันทึกหมายเหตุเรียบร้อยแล้ว", 3200, "success");
      closeInspector();
    } else {
      saveBtn.innerHTML = `${ICONS.save} บันทึกหมายเหตุ`;
      showToast("บันทึกหมายเหตุไม่สำเร็จ กรุณาลองใหม่", 3200, "error");
    }
  });
  document.getElementById("deletePinBtn").addEventListener("click", async () => {
    if (!confirm(`ต้องการลบหมายเหตุ "${pin.title || ""}" ใช่ไหม?`)) return;
    state.pins = state.pins.filter((p) => p.id !== pin.id);
    const ok = await deletePinFromBackend(pin.id);
    if (ok) {
      closeAllPinOverlays();
      updateStatsAndLists();
      showToast("ลบหมายเหตุแล้ว");
    }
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
      container.innerHTML = `<div class="list-empty">ยังไม่มีรายการตู้ 24CHARGE ในตัวกรองนี้</div>`;
      return;
    }

    container.innerHTML = kiosks
      .map((k) => {
        const st = STATUS_META[k.status] || STATUS_META.pending;
        const selected = k.id === state.selectedId ? "selected" : "";
        const subParts = [k.zone ? escapeHtml(k.zone) : "ไม่ระบุโซน"];
        if (k.notes) subParts.push(escapeHtml(k.notes));
        return `
          <button class="pin-list-item ${selected}" data-pin-id="${escapeHtml(k.id)}">
            <span class="pin-list-badge" style="background:${st.color};"></span>
            <div class="pin-list-meta">
              <div class="pin-list-title">
                <span>${escapeHtml(k.machineNo || "-")}</span>
                <span class="status-pill-sm" style="background:${st.bg};color:${st.color};">${st.label}</span>
              </div>
              <div class="pin-list-sub">${subParts.join(" · ")}</div>
            </div>
          </button>
        `;
      })
      .join("");
  } else if (state.activeTab === "notes") {
    const notes = state.pins.filter((p) => p.kind === "note");
    if (!notes.length) {
      container.innerHTML = `<div class="list-empty">ยังไม่มีหมุดหมายเหตุอื่นๆ</div>`;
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
      selectPin(id, { focus: true });
    });
  });
}

// ======================================================
// Mode, Admin Auth & Tool State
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
      const val = input.value.trim();
      if (!val) {
        showToast("กรุณาใส่เบอร์โทรของคุณ ไอเดีย 24Charge", 2800, "error");
        return;
      }
      confirmBtn.disabled = true;
      try {
        const res = await fetch("/api/auth/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: val }),
        });
        const data = await res.json();
        if (res.ok && data.ok && data.token) {
          state.adminToken = data.token;
          state.isAdmin = true;
          try {
            localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
          } catch {
            // ignore storage errors
          }
          syncAdminVisibility();
          showToast("ยืนยันสิทธิ์สำเร็จ! เข้าสู่โหมดแก้ไขแล้ว", 2800, "success");
          cleanup();
          resolve(true);
        } else {
          showToast(data.error || "เบอร์โทรไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง", 3200, "error");
        }
      } catch {
        showToast("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์เพื่อตรวจสอบสิทธิ์ได้", 3200, "error");
      } finally {
        confirmBtn.disabled = false;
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

async function logoutAdmin() {
  try {
    await fetch("/api/auth/logout", { method: "POST" });
  } catch {
    // ignore network error on logout
  }
  state.adminToken = "";
  state.isAdmin = false;
  try {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
  syncAdminVisibility();
  await toggleEditMode(false);
  showToast("ออกจากระบบแก้ไขแล้ว");
}

async function toggleEditMode(forceState = null) {
  const next = forceState !== null ? Boolean(forceState) : !state.isEditMode;

  if (next && !state.isAdmin) {
    const ok = await promptForEditPin();
    if (!ok) return;
  }

  state.isEditMode = next && state.isAdmin;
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
  if (state.detailPinId) renderPinDetailCard();
  if (state.editingPinId) renderInspector();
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
// Search (Kiosks + Notes + PDF Map Labels)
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
        if (m.pinId) {
          selectPin(m.pinId, { focus: true });
        } else {
          flyToPixel(m.x, m.y, 4.75);
        }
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
function copyShareUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete("view");
  navigator.clipboard.writeText(url.toString()).then(
    () => showToast("คัดลอกลิงก์แชร์แผนที่แล้ว ส่งให้ทีมงานดูและอัปเดตสถานะได้ทันที!", 3000, "success"),
    () => prompt("คัดลอกลิงก์ด้านล่างนี้:", url.toString())
  );
}

function exportCsv() {
  const header = ["ประเภท", "หมายเลขเครื่อง/หัวข้อ", "สถานะ/หมวดหมู่", "โซน", "รายละเอียด", "พิกัดX", "พิกัดY", "อัปเดตล่าสุด"];
  const rows = state.pins.map((p) => {
    if (p.kind === "kiosk") {
      const st = STATUS_META[p.status] || STATUS_META.pending;
      return ["24charge Kiosk", p.machineNo || "", st.label, p.zone || "", p.notes || "", p.x, p.y, p.updatedAt || ""];
    }
    const cat = NOTE_CATEGORIES[p.category] || NOTE_CATEGORIES.general;
    return ["หมายเหตุ", p.title || "", cat.label, p.zone || "", p.notes || "", p.x, p.y, p.updatedAt || ""];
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
  if (!state.isAdmin) {
    showToast("เฉพาะผู้ดูแลระบบที่เข้าสู่ระบบแล้วเท่านั้นที่นำเข้าไฟล์ JSON ได้", 3200, "error");
    return;
  }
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
        showToast("กรุณาเข้าสู่ระบบก่อนนำเข้าข้อมูล", 3200, "error");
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
    showToast(`นำเข้าข้อมูลสำเร็จ (${pins.length} รายการ)`, 3000, "success");
  } catch (err) {
    showToast("นำเข้าไฟล์ไม่สำเร็จ: " + err.message, 3200, "error");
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
    positionPinDetailCard();
    positionClusterPicker();
  });

  ["pinDetailCard", "clusterPicker"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      L.DomEvent.disableClickPropagation(el);
      L.DomEvent.disableScrollPropagation(el);
    }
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
  document.getElementById("shareBtn").addEventListener("click", () => copyShareUrl());
  document.getElementById("copyViewLinkBtn").addEventListener("click", () => copyShareUrl());

  const logoutBtn = document.getElementById("logoutAdminBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => logoutAdmin());
  }

  document.querySelectorAll("#editTools .tool-btn").forEach((btn) => {
    btn.addEventListener("click", () => setActiveTool(btn.dataset.tool));
  });
  document.getElementById("cancelPlacementBtn").addEventListener("click", () => setActiveTool("select"));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.activeTool !== "select") setActiveTool("select");
      else closeAllPinOverlays();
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
    showToast("ดึงข้อมูลล่าสุดจากฐานข้อมูลแล้ว", 2600, "success");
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

  // Periodic background refresh when viewing so shared viewers stay up to date
  setInterval(async () => {
    if (!state.cloudEnabled || state.isEditMode || state.editingPinId) return;
    await fetchPinsFromBackend();
    renderMarkers();
    updateStatsAndLists();
    if (state.detailPinId) renderPinDetailCard();
  }, 20000);
}

boot().catch((err) => {
  console.error(err);
  showToast("เกิดข้อผิดพลาดในการโหลดแผนที่: " + err.message, 5000, "error");
});
