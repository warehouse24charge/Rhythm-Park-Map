-- Dedicated table inside 24charge-db for Rhythm Park interactive site map pins
CREATE TABLE IF NOT EXISTS rhythm_park_pins (
  id TEXT PRIMARY KEY,
  map_key TEXT NOT NULL DEFAULT 'rhythm-park-2026',
  kind TEXT NOT NULL,
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rhythm_park_pins_map_key
  ON rhythm_park_pins(map_key);
