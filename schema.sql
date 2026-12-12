-- Esquema D1 para jovas-portfolio
-- Una fila por proyecto/foto: elimina el problema del blob único de KV
-- (límite de 25 MB, "último gana" entre dispositivos, duplicados).
-- updated_at permite al cliente comparar fechas y nunca pisar ediciones nuevas.

CREATE TABLE IF NOT EXISTS portfolio_projects (
  id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS portfolio_photos (
  id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Claves usadas: 'profile', 'brandAssets', 'stats'
CREATE TABLE IF NOT EXISTS portfolio_settings (
  key TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Mensajes enviados desde el formulario público de contacto
CREATE TABLE IF NOT EXISTS portfolio_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  project_type TEXT NOT NULL,
  budget TEXT,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL,
  read INTEGER NOT NULL DEFAULT 0
);

-- Contadores atómicos de analíticas globales en Cloudflare D1
CREATE TABLE IF NOT EXISTS portfolio_analytics_counters (
  metric_key TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  label TEXT,
  count INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);
