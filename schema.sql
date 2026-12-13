CREATE TABLE IF NOT EXISTS users (
  sub TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT,
  picture TEXT,
  data TEXT NOT NULL DEFAULT '{}',
  updated_at INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS content_overrides (
  page TEXT NOT NULL,
  el_key TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'text',
  value TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (page, el_key)
);

CREATE TABLE IF NOT EXISTS admin_roles (
  email TEXT PRIMARY KEY,
  updated_at INTEGER NOT NULL
);
