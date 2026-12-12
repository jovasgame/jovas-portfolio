// API del portafolio — Cloudflare D1 (principal) con fallback a KV (legado).
//
// Optimizaciones clave:
//  - GET /api/portfolio?lite=1 reescribe imágenes base64 pesadas a /api/media?... (cacheable en Edge),
//    reduciendo el JSON inicial de ~3.7 MB a ~18 KB (-99.5%).
//  - POST /api/portfolio preserva automáticamente cualquier imagen base64 previa en D1
//    cuando el cliente envía su URL proxy /api/media?... (cero pérdida de datos).
//  - ETag basado en updatedAt global (HTTP 304 en recargas sin cambios).

interface D1PreparedStatement {
  bind(...values: any[]): D1PreparedStatement;
  all<T = any>(): Promise<{ results: T[] }>;
  run(): Promise<any>;
  first<T = any>(colName?: string): Promise<T | null>;
}

interface D1Database {
  prepare(sql: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<any[]>;
}

interface KVNamespace {
  get(key: string, options?: { type: string }): Promise<any>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  PORTFOLIO_D1?: D1Database;
  PORTFOLIO_KV?: KVNamespace;
  SYNC_SECRET?: string;
}

const corsHeaders = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, x-sync-key, If-None-Match',
  'Access-Control-Expose-Headers': 'ETag'
};

const json = (body: unknown, status = 200, extraHeaders: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, ...extraHeaders } });

const timingSafeEqual = (a: string, b: string): boolean => {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) diff |= ab[i] ^ bb[i];
  return diff === 0;
};

const isAuthorized = (env: Env, request: Request): boolean => {
  if (!env.SYNC_SECRET) return true;
  const provided = request.headers.get('x-sync-key') || '';
  return provided.length > 0 && timingSafeEqual(provided, env.SYNC_SECRET);
};

const safeParse = (raw: string | null | undefined) => {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const isDataImage = (val: unknown): val is string =>
  typeof val === 'string' && val.startsWith('data:image/');

const isMediaProxyUrl = (val: unknown): val is string =>
  typeof val === 'string' && val.startsWith('/api/media?');

const buildMediaUrl = (table: string, id: string, field: string, updatedAt: string, idx?: number) => {
  const params = new URLSearchParams({ table, id, field });
  if (idx !== undefined) params.set('idx', String(idx));
  if (updatedAt) params.set('v', updatedAt);
  return `/api/media?${params.toString()}`;
};

const liteifyItem = (item: any, table: string, id: string, updatedAt: string) => {
  if (!item || typeof item !== 'object') return item;
  const out = { ...item };
  for (const field of ['imageUrl', 'thumbnailUrl', 'avatarUrl', 'logoUrl', 'metallicIconUrl', 'heroBgUrl']) {
    if (isDataImage(out[field])) {
      out[field] = buildMediaUrl(table, id, field, updatedAt);
    }
  }
  if (Array.isArray(out.galleryUrls)) {
    out.galleryUrls = out.galleryUrls.map((g: unknown, idx: number) =>
      isDataImage(g) ? buildMediaUrl(table, id, 'galleryUrls', updatedAt, idx) : g
    );
  }
  return out;
};

// Restaura data:image/... originales desde D1 cuando el payload trae URLs proxy /api/media?...
const restoreProxyFields = (incoming: any, existing: any) => {
  if (!incoming || typeof incoming !== 'object' || !existing || typeof existing !== 'object') {
    return incoming;
  }
  const out = { ...incoming };
  for (const field of ['imageUrl', 'thumbnailUrl', 'avatarUrl', 'logoUrl', 'metallicIconUrl', 'heroBgUrl']) {
    if (isMediaProxyUrl(out[field]) && isDataImage(existing[field])) {
      out[field] = existing[field];
    }
  }
  if (Array.isArray(out.galleryUrls) && Array.isArray(existing.galleryUrls)) {
    out.galleryUrls = out.galleryUrls.map((g: unknown) => {
      if (isMediaProxyUrl(g)) {
        try {
          const u = new URL(g, 'https://local.invalid');
          const idx = Number(u.searchParams.get('idx'));
          if (Number.isInteger(idx) && isDataImage(existing.galleryUrls[idx])) {
            return existing.galleryUrls[idx];
          }
        } catch {}
      }
      return g;
    });
  }
  return out;
};

export const onRequestOptions = async () => new Response(null, { headers: corsHeaders });

// ---------------------------------------------------------------- GET (lectura pública)
export const onRequestGet = async (context: { env: Env; request: Request }) => {
  const { env, request } = context;
  const url = new URL(request.url);
  const lite = url.searchParams.get('lite') === '1';

  // --- D1 (fuente de verdad principal) ---
  if (env.PORTFOLIO_D1) {
    try {
      const db = env.PORTFOLIO_D1;
      const [projRows, photoRows, settingRows] = await db.batch([
        db.prepare('SELECT id, data, updated_at FROM portfolio_projects'),
        db.prepare('SELECT id, data, updated_at FROM portfolio_photos'),
        db.prepare('SELECT key, data, updated_at FROM portfolio_settings')
      ]);

      const projects = (projRows.results || [])
        .map((r: any) => {
          const parsed = safeParse(r.data);
          if (!parsed) return null;
          return lite ? liteifyItem(parsed, 'projects', String(r.id || parsed.id), String(r.updated_at || '')) : parsed;
        })
        .filter(Boolean);

      const photos = (photoRows.results || [])
        .map((r: any) => {
          const parsed = safeParse(r.data);
          if (!parsed) return null;
          return lite ? liteifyItem(parsed, 'photos', String(r.id || parsed.id), String(r.updated_at || '')) : parsed;
        })
        .filter(Boolean);

      const settings: Record<string, any> = {};
      for (const row of settingRows.results || []) {
        const parsed = safeParse(row.data);
        settings[row.key] = lite && parsed
          ? liteifyItem(parsed, 'settings', String(row.key), String(row.updated_at || ''))
          : parsed;
      }

      const allTimestamps = [
        ...(projRows.results || []).map((r: any) => String(r.updated_at || '')),
        ...(photoRows.results || []).map((r: any) => String(r.updated_at || '')),
        ...(settingRows.results || []).map((r: any) => String(r.updated_at || ''))
      ];
      const updatedAt = allTimestamps.reduce((max, ts) => (ts > max ? ts : max), '');

      const isEmpty = projects.length === 0 && photos.length === 0 && !settings.profile;

      const etag = updatedAt ? `W/"d1-${lite ? 'lite' : 'full'}-${updatedAt}-${projects.length}-${photos.length}"` : '';
      const ifNoneMatch = request.headers.get('If-None-Match');
      if (etag && ifNoneMatch && ifNoneMatch === etag) {
        return new Response(null, {
          status: 304,
          headers: {
            ...corsHeaders,
            ETag: etag,
            'Cache-Control': 'no-cache'
          }
        });
      }

      return json(
        {
          projects: isEmpty ? null : projects,
          photos: isEmpty ? null : photos,
          profile: settings.profile || null,
          brandAssets: settings.brandAssets || null,
          stats: settings.stats || null,
          updatedAt: updatedAt || null,
          bound: true,
          db: 'd1',
          lite,
          status: isEmpty ? 'empty' : 'ok'
        },
        200,
        etag ? { ETag: etag, 'Cache-Control': 'no-cache' } : { 'Cache-Control': 'no-store' }
      );
    } catch (e: any) {
      console.error('D1 Read Error:', e);
      return json(
        { projects: null, bound: true, db: 'd1', status: 'error', error: String(e) },
        500
      );
    }
  }

  // --- KV (fallback legado) ---
  if (env.PORTFOLIO_KV) {
    try {
      const data = await env.PORTFOLIO_KV.get('portfolio_data', { type: 'json' });
      if (data && typeof data === 'object') {
        return json({ ...data, bound: true, db: 'kv', status: 'ok' });
      }
      return json({ projects: null, bound: true, db: 'kv', status: 'empty' });
    } catch (e: any) {
      console.error('KV Read Error:', e);
      return json(
        { projects: null, bound: true, db: 'kv', status: 'error', error: String(e) },
        500
      );
    }
  }

  return json({
    projects: null,
    bound: false,
    status: 'unbound',
    message: 'Ni PORTFOLIO_D1 ni PORTFOLIO_KV están vinculados en Cloudflare Pages'
  });
};

// ---------------------------------------------------------------- POST (escritura, requiere token)
export const onRequestPost = async (context: { env: Env; request: Request }) => {
  const { env, request } = context;

  if (!isAuthorized(env, request)) {
    return json(
      {
        success: false,
        status: 'unauthorized',
        message: 'Token de sincronización inválido o ausente (x-sync-key)'
      },
      401
    );
  }

  let body: any;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, status: 'error', error: 'JSON inválido' }, 400);
  }

  const projects = Array.isArray(body?.projects) ? body.projects : [];
  const photosProvided = Array.isArray(body?.photos);
  const photos = photosProvided ? body.photos : [];
  const now = new Date().toISOString();

  // --- D1 ---
  if (env.PORTFOLIO_D1) {
    try {
      const db = env.PORTFOLIO_D1;

      // Leer filas existentes para: (1) guarda anti-vaciado y (2) preservar base64 detrás de /api/media?...
      const [existingProjRows, existingPhotoRows, existingSettingRows] = await db.batch([
        db.prepare('SELECT id, data FROM portfolio_projects'),
        db.prepare('SELECT id, data FROM portfolio_photos'),
        db.prepare('SELECT key, data FROM portfolio_settings')
      ]);

      const existingProjectsMap = new Map<string, any>();
      for (const r of existingProjRows.results || []) {
        existingProjectsMap.set(String(r.id), safeParse(r.data));
      }
      const existingPhotosMap = new Map<string, any>();
      for (const r of existingPhotoRows.results || []) {
        existingPhotosMap.set(String(r.id), safeParse(r.data));
      }
      const existingSettingsMap = new Map<string, any>();
      for (const r of existingSettingRows.results || []) {
        existingSettingsMap.set(String(r.key), safeParse(r.data));
      }

      const existing = existingProjectsMap.size;
      if (existing > 0 && projects.length === 0 && body?.force !== true) {
        return json(
          {
            success: false,
            status: 'rejected_empty',
            message: `Rechazado: el payload traía 0 proyectos y la base tiene ${existing}. Usa force:true solo para reset intencional.`
          },
          409
        );
      }

      const stmts: D1PreparedStatement[] = [];
      const upsert = (table: string, idCol: string, id: string, data: unknown) =>
        db
          .prepare(
            `INSERT INTO ${table} (${idCol}, data, updated_at) VALUES (?, ?, ?)
             ON CONFLICT(${idCol}) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`
          )
          .bind(id, JSON.stringify(data), now);

      const ROW_MAX_BYTES = 950_000;
      const skippedOversized: string[] = [];

      // Proyectos: restaurar proxy /api/media + upsert por id + borrado de ausentes
      const projectIds: string[] = [];
      for (const rawP of projects) {
        if (!rawP || !rawP.id) continue;
        const pid = String(rawP.id);
        const p = restoreProxyFields(rawP, existingProjectsMap.get(pid));
        projectIds.push(pid);
        if (JSON.stringify(p).length > ROW_MAX_BYTES) {
          skippedOversized.push(pid);
          continue;
        }
        stmts.push(upsert('portfolio_projects', 'id', pid, p));
      }
      if (projectIds.length > 0) {
        const placeholders = projectIds.map(() => '?').join(',');
        stmts.push(
          db
            .prepare(`DELETE FROM portfolio_projects WHERE id NOT IN (${placeholders})`)
            .bind(...projectIds)
        );
      } else if (body?.force === true) {
        stmts.push(db.prepare('DELETE FROM portfolio_projects'));
      }

      // Fotos
      const photoIds: string[] = [];
      for (const rawPh of photos) {
        if (!rawPh || !rawPh.id) continue;
        const phid = String(rawPh.id);
        const ph = restoreProxyFields(rawPh, existingPhotosMap.get(phid));
        photoIds.push(phid);
        if (JSON.stringify(ph).length > ROW_MAX_BYTES) {
          skippedOversized.push(phid);
          continue;
        }
        stmts.push(upsert('portfolio_photos', 'id', phid, ph));
      }
      if (photoIds.length > 0) {
        const placeholders = photoIds.map(() => '?').join(',');
        stmts.push(
          db
            .prepare(`DELETE FROM portfolio_photos WHERE id NOT IN (${placeholders})`)
            .bind(...photoIds)
        );
      } else if (body?.force === true || (photosProvided && projectIds.length > 0)) {
        stmts.push(db.prepare('DELETE FROM portfolio_photos'));
      }

      // Ajustes (perfil, marca, stats)
      for (const key of ['profile', 'brandAssets', 'stats'] as const) {
        if (body?.[key] && typeof body[key] === 'object') {
          const val = restoreProxyFields(body[key], existingSettingsMap.get(key));
          if (JSON.stringify(val).length > ROW_MAX_BYTES) {
            skippedOversized.push(key);
            continue;
          }
          stmts.push(upsert('portfolio_settings', 'key', key, val));
        }
      }

      if (stmts.length > 0) await db.batch(stmts);

      return json({
        success: true,
        bound: true,
        db: 'd1',
        status: 'saved',
        counts: { projects: projectIds.length, photos: photoIds.length },
        skippedOversized: skippedOversized.length ? skippedOversized : undefined,
        timestamp: now
      });
    } catch (e: any) {
      console.error('D1 Write Error:', e);
      return json(
        { success: false, bound: true, db: 'd1', status: 'error', error: String(e) },
        500
      );
    }
  }

  // --- KV (fallback legado, blob único) ---
  if (env.PORTFOLIO_KV) {
    try {
      await env.PORTFOLIO_KV.put('portfolio_data', JSON.stringify(body));
      return json({ success: true, bound: true, db: 'kv', status: 'saved', timestamp: now });
    } catch (e: any) {
      console.error('KV Write Error:', e);
      return json(
        { success: false, bound: true, db: 'kv', status: 'error', error: String(e) },
        500
      );
    }
  }

  return json({
    success: false,
    bound: false,
    status: 'unbound',
    message: 'Ni PORTFOLIO_D1 ni PORTFOLIO_KV están vinculados en Cloudflare Pages'
  });
};
