// Cloudflare Worker API for jpl1 — Google login + progress sync (D1).
// Static files are still served from the assets binding; this Worker only
// handles /api/* (see run_worker_first in wrangler.json).

const SESSION_TTL_SECONDS = 60 * 60 * 24 * 14; // 14 hari
const MAX_BODY_BYTES = 256 * 1024;
const MAX_CONTENT_BODY_BYTES = 3 * 1024 * 1024; // panel edit (teks + gambar)
const MAX_CONTENT_VALUE_CHARS = 700000;
const SESSION_COOKIE = 'nb_session';
const DEFAULT_ADMIN_EMAILS = ['aridlwan1@gmail.com'];

const ALLOWED_HOSTS = new Set([
  'ar0xw.github.io',
  'jpl1.aridlwan1.workers.dev',
  'jpl1.my.id',
  'www.jpl1.my.id',
  'inpdia.my.id',
  'www.inpdia.my.id',
  'localhost',
  '127.0.0.1',
]);

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function corsHeaders(origin) {
  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
  if (origin) headers['Access-Control-Allow-Origin'] = origin;
  return headers;
}

function allowedOrigin(request) {
  const origin = request.headers.get('Origin') || '';
  if (!origin) return '';
  try {
    const url = new URL(origin);
    return ALLOWED_HOSTS.has(url.hostname) ? origin : '';
  } catch {
    return '';
  }
}

function json(data, status = 200, origin = '') {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders(origin),
    },
  });
}

function bytesToB64url(bytes) {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64urlToBytes(str) {
  const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
  const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/') + pad);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function hmacKey(secret) {
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

async function hmacSign(secret, data) {
  const key = await hmacKey(secret);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
  return bytesToB64url(new Uint8Array(sig));
}

async function hmacVerify(secret, data, sigB64) {
  try {
    const key = await hmacKey(secret);
    return await crypto.subtle.verify(
      'HMAC',
      key,
      b64urlToBytes(sigB64),
      new TextEncoder().encode(data)
    );
  } catch {
    return false;
  }
}

async function createSessionToken(env, user) {
  const payload = {
    sub: user.sub,
    email: user.email,
    name: user.name,
    picture: user.picture,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const body = bytesToB64url(new TextEncoder().encode(JSON.stringify(payload)));
  const sig = await hmacSign(env.SESSION_SECRET, body);
  return `${body}.${sig}`;
}

async function readSession(env, token) {
  if (!token || !env.SESSION_SECRET) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const ok = await hmacVerify(env.SESSION_SECRET, parts[0], parts[1]);
  if (!ok) return null;
  try {
    const payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[0])));
    if (!payload.sub || !payload.exp || payload.exp * 1000 < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

function sessionFromRequest(request) {
  const header = request.headers.get('Authorization') || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (match) return match[1];
  const cookie = request.headers.get('Cookie') || '';
  for (const part of cookie.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === SESSION_COOKIE) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return '';
}

function sessionCookie(token, maxAge = SESSION_TTL_SECONDS) {
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}`;
}

async function readJson(request, maxBytes = MAX_BODY_BYTES) {
  const declared = Number(request.headers.get('Content-Length') || 0);
  if (declared > maxBytes) throw new HttpError(413, 'Data terlalu besar.');
  const text = await request.text();
  if (text.length > maxBytes) throw new HttpError(413, 'Data terlalu besar.');
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new HttpError(400, 'JSON tidak valid.');
  }
}

async function loadUser(env, sub) {
  const row = await env.DB.prepare(
    'SELECT sub, email, name, picture, data, updated_at FROM users WHERE sub = ?'
  )
    .bind(sub)
    .first();
  if (!row) return null;
  let data = {};
  try {
    data = JSON.parse(row.data || '{}');
  } catch {
    data = {};
  }
  return { ...row, data };
}

function publicUser(row) {
  const data = row.data || {};
  return {
    sub: row.sub,
    email: row.email,
    name: row.name || row.email,
    picture: row.picture || '',
    hiraganaMastered: Array.isArray(data.hiraganaMastered) ? data.hiraganaMastered : [],
    katakanaMastered: Array.isArray(data.katakanaMastered) ? data.katakanaMastered : [],
    progress: data.progress || null,
    timeline: data.timeline || null,
    updated_at: row.updated_at || 0,
  };
}

async function saveUser(env, row) {
  await env.DB.prepare(
    `INSERT INTO users (sub, email, name, picture, data, updated_at)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(sub) DO UPDATE SET
       email = excluded.email,
       name = excluded.name,
       picture = excluded.picture,
       data = excluded.data,
       updated_at = excluded.updated_at`
  )
    .bind(
      row.sub,
      row.email,
      row.name || '',
      row.picture || '',
      JSON.stringify(row.data || {}),
      Date.now()
    )
    .run();
}

async function verifyGoogleCredential(env, credential) {
  if (!env.GOOGLE_CLIENT_ID) {
    throw new HttpError(500, 'Login Google belum dikonfigurasi di server.');
  }
  if (!credential) throw new HttpError(400, 'Credential Google kosong.');

  const res = await fetch(
    'https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(credential),
    { headers: { Accept: 'application/json' } }
  );
  if (!res.ok) throw new HttpError(401, 'Token Google tidak valid atau kedaluwarsa.');

  const info = await res.json();
  if (info.aud !== env.GOOGLE_CLIENT_ID) {
    throw new HttpError(401, 'Client ID Google tidak cocok.');
  }
  if (info.email_verified !== 'true' && info.email_verified !== true) {
    throw new HttpError(403, 'Email Google belum diverifikasi.');
  }
  if (!(Number(info.exp) * 1000 > Date.now())) {
    throw new HttpError(401, 'Token Google sudah kedaluwarsa.');
  }
  if (info.iss !== 'accounts.google.com' && info.iss !== 'https://accounts.google.com') {
    throw new HttpError(401, 'Penerbit token tidak valid.');
  }

  return {
    sub: String(info.sub || ''),
    email: String(info.email || ''),
    name: String(info.name || info.email || ''),
    picture: String(info.picture || ''),
  };
}

async function requireUser(env, request) {
  const payload = await readSession(env, sessionFromRequest(request));
  if (!payload) throw new HttpError(401, 'Silakan login dengan Google.');
  return payload;
}

function adminEmails(env) {
  const raw = String(env.ADMIN_EMAILS || '').trim() || DEFAULT_ADMIN_EMAILS.join(',');
  return raw
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

function isAdminEmail(env, email) {
  return adminEmails(env).includes(String(email || '').trim().toLowerCase());
}

let adminSchemaPromise = null;
function ensureAdminSchema(env) {
  if (!env.DB) return Promise.resolve();
  if (!adminSchemaPromise) {
    adminSchemaPromise = env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS admin_roles (
        email TEXT PRIMARY KEY,
        updated_at INTEGER NOT NULL
      )`
    )
      .run()
      .catch((err) => {
        adminSchemaPromise = null;
        throw err;
      });
  }
  return adminSchemaPromise;
}

async function isAdminUser(env, email) {
  const value = String(email || '').trim().toLowerCase();
  if (!value) return false;
  if (isAdminEmail(env, value)) return true;
  await ensureAdminSchema(env);
  const row = await env.DB.prepare('SELECT email FROM admin_roles WHERE email = ?')
    .bind(value)
    .first();
  return Boolean(row);
}

async function requireAdmin(env, request) {
  const session = await requireUser(env, request);
  if (!(await isAdminUser(env, session.email))) {
    throw new HttpError(403, 'Hanya admin yang boleh mengubah konten.');
  }
  return session;
}

function normalizePageKey(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (!value || value.length > 160) return '';
  if (!/^[a-z0-9][a-z0-9/_-]*$/.test(value)) return '';
  return value.replace(/\/{2,}/g, '/').replace(/^\/+|\/+$/g, '') || '';
}

let contentSchemaPromise = null;

function ensureContentSchema(env) {
  if (!env.DB) return Promise.resolve();
  if (!contentSchemaPromise) {
    contentSchemaPromise = env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS content_overrides (
        page TEXT NOT NULL,
        el_key TEXT NOT NULL,
        kind TEXT NOT NULL DEFAULT 'text',
        value TEXT NOT NULL,
        updated_at INTEGER NOT NULL,
        PRIMARY KEY (page, el_key)
      )`
    )
      .run()
      .catch((err) => {
        contentSchemaPromise = null;
        throw err;
      });
  }
  return contentSchemaPromise;
}

let pageHitsSchemaPromise = null;

function ensurePageHitsSchema(env) {
  if (!env.DB) return Promise.resolve();
  if (!pageHitsSchemaPromise) {
    pageHitsSchemaPromise = env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS page_hits (
        page TEXT PRIMARY KEY,
        hits INTEGER NOT NULL DEFAULT 0,
        last_hit INTEGER NOT NULL DEFAULT 0
      )`
    )
      .run()
      .catch((err) => {
        pageHitsSchemaPromise = null;
        throw err;
      });
  }
  return pageHitsSchemaPromise;
}

function normalizeStudyLogs(raw) {
  if (!Array.isArray(raw)) return null;
  const out = [];
  raw.slice(0, 400).forEach((item) => {
    if (!item || typeof item !== 'object') return;
    const date = String(item.date || '').slice(0, 10);
    const start = String(item.start || '').slice(0, 5);
    const end = String(item.end || '').slice(0, 5);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
    if (!/^\d{2}:\d{2}$/.test(start) || !/^\d{2}:\d{2}$/.test(end)) return;
    out.push({
      id: String(item.id || '').slice(0, 40) || `${date}-${start.replace(':', '')}`,
      date,
      start,
      end,
      topic: String(item.topic || '').slice(0, 160),
      note: String(item.note || '').slice(0, 240),
    });
  });
  return out;
}

async function mergeUserData(env, sub, patch) {
  const row = await loadUser(env, sub);
  if (!row) throw new HttpError(401, 'Akun tidak ditemukan, silakan login ulang.');
  if (Array.isArray(patch.hiraganaMastered)) row.data.hiraganaMastered = patch.hiraganaMastered;
  if (Array.isArray(patch.katakanaMastered)) row.data.katakanaMastered = patch.katakanaMastered;
  if (patch.progress && typeof patch.progress === 'object') row.data.progress = patch.progress;
  if (patch.timeline && typeof patch.timeline === 'object') row.data.timeline = patch.timeline;
  const studyLogs = normalizeStudyLogs(patch.studyLogs);
  if (studyLogs) row.data.studyLogs = studyLogs;
  await saveUser(env, row);
  return row;
}

async function handleApi(request, env, url, origin) {
  const path = url.pathname;
  const method = request.method.toUpperCase();

  if (method === 'GET' && path === '/api/health') {
    return json(
      {
        ok: true,
        db: Boolean(env.DB),
        auth: Boolean(env.GOOGLE_CLIENT_ID),
        session: Boolean(env.SESSION_SECRET),
      },
      200,
      origin
    );
  }

  // Catat satu kunjungan halaman. Tanpa login; hanya menambah hitungan.
  if (method === 'POST' && path === '/api/track') {
    if (!env.DB) return json({ ok: false }, 200, origin);
    const body = await readJson(request, 2048).catch(() => null);
    const page = normalizePageKey(body && body.page);
    if (!page) return json({ ok: false }, 200, origin);
    await ensurePageHitsSchema(env);
    const now = Date.now();
    await env.DB.prepare(
      `INSERT INTO page_hits (page, hits, last_hit) VALUES (?, 1, ?)
       ON CONFLICT(page) DO UPDATE SET hits = hits + 1, last_hit = excluded.last_hit`
    )
      .bind(page, now)
      .run();
    return json({ ok: true }, 200, origin);
  }

  // Laporan halaman terpakai (khusus admin).
  if (method === 'GET' && path === '/api/pages') {
    await requireAdmin(env, request);
    await ensurePageHitsSchema(env);
    const rows = await env.DB.prepare(
      'SELECT page, hits, last_hit FROM page_hits ORDER BY hits DESC, page'
    ).all();
    return json({ pages: rows.results || [] }, 200, origin);
  }

  if (method === 'GET' && path === '/api/auth/config') {
    return json({ googleClientId: env.GOOGLE_CLIENT_ID || '' }, 200, origin);
  }

  if (method === 'POST' && path === '/api/auth/google') {
    const body = await readJson(request);
    const profile = await verifyGoogleCredential(env, body.credential);

    let row = await loadUser(env, profile.sub);
    if (!row) {
      row = {
        sub: profile.sub,
        email: profile.email,
        name: profile.name,
        picture: profile.picture,
        data: {},
      };
    } else {
      row.email = profile.email;
      row.name = profile.name;
      row.picture = profile.picture;
    }
    if (Array.isArray(body.hiraganaMastered)) row.data.hiraganaMastered = body.hiraganaMastered;
    if (Array.isArray(body.katakanaMastered)) row.data.katakanaMastered = body.katakanaMastered;
    if (body.progress && typeof body.progress === 'object') row.data.progress = body.progress;
    if (body.timeline && typeof body.timeline === 'object') row.data.timeline = body.timeline;

    await saveUser(env, row);
    const token = await createSessionToken(env, row);
    const response = json({ user: publicUser(row), token }, 200, origin);
    response.headers.append('Set-Cookie', sessionCookie(token));
    return response;
  }

  if (method === 'GET' && path === '/api/auth/me') {
    const session = await readSession(env, sessionFromRequest(request));
    if (!session) return json({ user: null, canEdit: false }, 200, origin);
    const row = await loadUser(env, session.sub);
    const email = row ? row.email : session.email;
    return json(
      { user: row ? publicUser(row) : null, canEdit: await isAdminUser(env, email) },
      200,
      origin
    );
  }

  if (method === 'POST' && path === '/api/auth/logout') {
    const response = json({ ok: true }, 200, origin);
    response.headers.append('Set-Cookie', sessionCookie('', 0));
    return response;
  }

  if (method === 'GET' && path === '/api/content') {
    const page = normalizePageKey(url.searchParams.get('page'));
    if (!page) throw new HttpError(400, 'Parameter page tidak valid.');
    await ensureContentSchema(env);
    const rows = await env.DB.prepare(
      'SELECT el_key, kind, value, updated_at FROM content_overrides WHERE page = ? ORDER BY el_key'
    )
      .bind(page)
      .all();
    const overrides = {};
    let updatedAt = 0;
    for (const row of rows.results || []) {
      overrides[row.el_key] = { kind: row.kind, value: row.value };
      if (row.updated_at > updatedAt) updatedAt = row.updated_at;
    }
    return json({ page, overrides, updated_at: updatedAt }, 200, origin);
  }

  if (method === 'POST' && path === '/api/content') {
    const session = await requireAdmin(env, request);
    const page = normalizePageKey(url.searchParams.get('page'));
    if (!page) throw new HttpError(400, 'Parameter page tidak valid.');
    await ensureContentSchema(env);
    const body = await readJson(request, MAX_CONTENT_BODY_BYTES);
    const now = Date.now();

    if (body.reset === true) {
      await env.DB.prepare('DELETE FROM content_overrides WHERE page = ?').bind(page).run();
      return json({ ok: true, page, cleared: true, by: session.email }, 200, origin);
    }

    const overrides = body.overrides && typeof body.overrides === 'object' ? body.overrides : {};
    const deletes = Array.isArray(body.delete) ? body.delete : [];
    const statements = [];
    let saved = 0;
    let removed = 0;

    for (const [rawKey, entry] of Object.entries(overrides)) {
      const key = String(rawKey || '');
      if (!key || key.length > 500) throw new HttpError(400, 'Key konten tidak valid.');
      if (!entry || typeof entry !== 'object') continue;
      const kind = String(entry.kind || 'text');
      if (!['text', 'img', 'href', 'style'].includes(kind)) {
        throw new HttpError(400, 'Jenis konten tidak valid.');
      }
      const value = String(entry.value == null ? '' : entry.value);
      if (value.length > MAX_CONTENT_VALUE_CHARS) {
        throw new HttpError(413, 'Satu konten terlalu besar (maks ~700 KB).');
      }
      statements.push(
        env.DB.prepare(
          `INSERT INTO content_overrides (page, el_key, kind, value, updated_at)
           VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(page, el_key) DO UPDATE SET
             kind = excluded.kind,
             value = excluded.value,
             updated_at = excluded.updated_at`
        ).bind(page, key, kind, value, now)
      );
      saved += 1;
    }

    for (const rawKey of deletes) {
      const key = String(rawKey || '');
      if (!key || key.length > 500) continue;
      statements.push(
        env.DB.prepare('DELETE FROM content_overrides WHERE page = ? AND el_key = ?').bind(page, key)
      );
      removed += 1;
    }

    if (!statements.length) return json({ ok: true, page, saved: 0, removed: 0 }, 200, origin);
    if (statements.length > 400) throw new HttpError(413, 'Terlalu banyak perubahan dalam satu simpan.');
    await env.DB.batch(statements);
    return json({ ok: true, page, saved, removed, by: session.email }, 200, origin);
  }

  if (method === 'GET' && path === '/api/admin/users') {
    await requireAdmin(env, request);
    await ensureAdminSchema(env);
    const users = await env.DB.prepare(
      'SELECT email, name, picture, updated_at FROM users ORDER BY updated_at DESC LIMIT 200'
    ).all();
    const roles = await env.DB.prepare('SELECT email, updated_at FROM admin_roles ORDER BY email').all();
    return json(
      {
        users: users.results || [],
        admins: (roles.results || []).map((row) => row.email),
        envAdmins: adminEmails(env),
      },
      200,
      origin
    );
  }

  if (method === 'POST' && path === '/api/admin/users') {
    const session = await requireAdmin(env, request);
    await ensureAdminSchema(env);
    const body = await readJson(request);
    const email = String(body.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new HttpError(400, 'Email tidak valid.');
    }
    const makeAdmin = body.admin !== false;
    if (!makeAdmin && isAdminEmail(env, email)) {
      throw new HttpError(400, 'Admin bawaan tidak bisa dicabut.');
    }
    if (makeAdmin) {
      await env.DB.prepare(
        `INSERT INTO admin_roles (email, updated_at) VALUES (?, ?)
         ON CONFLICT(email) DO UPDATE SET updated_at = excluded.updated_at`
      )
        .bind(email, Date.now())
        .run();
    } else {
      await env.DB.prepare('DELETE FROM admin_roles WHERE email = ?').bind(email).run();
    }
    return json({ ok: true, email, admin: makeAdmin, by: session.email }, 200, origin);
  }

  if (method === 'GET' && path === '/api/study-logs') {
    const session = await requireUser(env, request);
    const row = await loadUser(env, session.sub);
    const logs = row && row.data ? normalizeStudyLogs(row.data.studyLogs) || [] : [];
    return json({ logs, updated_at: (row && row.updated_at) || 0 }, 200, origin);
  }

  // Tambah satu sesi (dipakai pencatatan otomatis): id sama tidak dobel
  if (method === 'POST' && path === '/api/study-logs') {
    const session = await requireUser(env, request);
    const body = await readJson(request);
    const incoming = normalizeStudyLogs([body.log]);
    if (!incoming || !incoming.length) throw new HttpError(400, 'Data sesi tidak valid.');
    const row = await loadUser(env, session.sub);
    if (!row) throw new HttpError(401, 'Akun tidak ditemukan, silakan login ulang.');
    const logs = normalizeStudyLogs(row.data.studyLogs) || [];
    const entry = incoming[0];
    if (!logs.some((item) => item.id === entry.id)) logs.push(entry);
    row.data.studyLogs = logs.slice(-400);
    await saveUser(env, row);
    return json({ ok: true, logs: row.data.studyLogs }, 200, origin);
  }

  if (method === 'POST' && (path === '/api/progress' || path === '/api/sync')) {
    const session = await requireUser(env, request);
    const body = await readJson(request);
    const row = await mergeUserData(env, session.sub, body);
    return json({ ok: true, updated_at: row.updated_at || Date.now() }, 200, origin);
  }

  throw new HttpError(404, 'Endpoint tidak ditemukan.');
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = allowedOrigin(request);

    if (!url.pathname.startsWith('/api/')) {
      if (env.ASSETS) return env.ASSETS.fetch(request);
      return new Response('Not found', { status: 404 });
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    try {
      return await handleApi(request, env, url, origin);
    } catch (err) {
      const status = err instanceof HttpError ? err.status : 500;
      const message = err instanceof HttpError ? err.message : 'Terjadi kesalahan di server.';
      return json({ error: message }, status, origin);
    }
  },
};
