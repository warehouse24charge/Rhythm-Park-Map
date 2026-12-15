import json
import math
import os
import shutil
from datetime import datetime, timezone
from pathlib import Path
from PIL import Image

ROOT_DIR = Path(__file__).resolve().parent.parent
CHUNKS_DIR = ROOT_DIR / ".build-chunks"
TILES_DIR = ROOT_DIR / "public" / "tiles"
META_PATH = CHUNKS_DIR / "meta.json"
MAP_INFO_PATH = ROOT_DIR / "public" / "data" / "map-info.json"

TILE_SIZE = 512
WEBP_QUALITY = 90


def main():
    meta = json.loads(META_PATH.read_text(encoding="utf-8"))
    full_w = meta["fullW"]
    full_h = meta["fullH"]

    # Determine zoom levels so zoom 0 fits within 1 tile (512x512)
    max_dim = max(full_w, full_h)
    max_zoom = math.ceil(math.log2(max_dim / TILE_SIZE))
    print(f"Map {full_w}x{full_h} -> tileSize={TILE_SIZE}, maxZoom={max_zoom}")

    Image.MAX_IMAGE_PIXELS = None
    if TILES_DIR.exists():
        shutil.rmtree(TILES_DIR)
    full_img = Image.new("RGB", (full_w, full_h), (255, 255, 255))

    for ch in meta["chunks"]:
        p = CHUNKS_DIR / ch["name"]
        with Image.open(p) as im:
            rgb = im.convert("RGB")
            full_img.paste(rgb, (ch["cx"], ch["cy"]))
        print(f"Composited {ch['name']} at ({ch['cx']}, {ch['cy']})")

    # Generate zoom pyramid from max_zoom down to 0
    level_img = full_img
    zoom_meta = {}

    for z in range(max_zoom, -1, -1):
        w, h = level_img.size
        cols = math.ceil(w / TILE_SIZE)
        rows = math.ceil(h / TILE_SIZE)
        zoom_meta[str(z)] = {"width": w, "height": h, "cols": cols, "rows": rows}
        print(f"Slicing zoom {z}: {w}x{h} -> {cols}x{rows} = {cols * rows} tiles")

        for x in range(cols):
            x_dir = TILES_DIR / str(z) / str(x)
            x_dir.mkdir(parents=True, exist_ok=True)
            px = x * TILE_SIZE
            cw = min(TILE_SIZE, w - px)

            for y in range(rows):
                py = y * TILE_SIZE
                ch = min(TILE_SIZE, h - py)
                crop = level_img.crop((px, py, px + cw, py + ch))
                if cw < TILE_SIZE or ch < TILE_SIZE:
                    tile = Image.new("RGB", (TILE_SIZE, TILE_SIZE), (255, 255, 255))
                    tile.paste(crop, (0, 0))
                else:
                    tile = crop

                out_file = x_dir / f"{y}.webp"
                tile.save(out_file, "WEBP", quality=WEBP_QUALITY, method=4)

        if z > 0:
            divisor = 2 ** (max_zoom - (z - 1))
            next_w = max(1, round(full_w / divisor))
            next_h = max(1, round(full_h / divisor))
            level_img = full_img.resize((next_w, next_h), Image.Resampling.LANCZOS)

    MAP_INFO_PATH.parent.mkdir(parents=True, exist_ok=True)
    MAP_INFO_PATH.write_text(
        json.dumps(
            {
                "title": "Rhythm Park (EDC Thailand 2026) — 24charge Site Map",
                "sourcePdf": meta.get("sourcePdf", ""),
                "tileVersion": datetime.now(timezone.utc).strftime("%Y%m%d%H%M%S"),
                "width": full_w,
                "height": full_h,
                "tileSize": TILE_SIZE,
                "minZoom": 0,
                "maxNativeZoom": max_zoom,
                "maxZoom": max_zoom + 2,
                "zooms": zoom_meta,
            },
            indent=2,
        ),
        encoding="utf-8",
    )
    print("Done! Saved map-info.json and all WebP tiles.")


if __name__ == "__main__":
    main()
