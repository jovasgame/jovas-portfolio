// API de analíticas globales reales — Cloudflare D1 + geolocalización nativa request.cf.country.
// - POST: público (registra pageviews, visitantes únicos, clics agrupados, vistas de proyecto y leads).
// - GET: protegido por SYNC_SECRET (x-sync-key) para consulta en el AdminDashboard.

interface D1PreparedStatement {
  bind(...values: any[]): D1PreparedStatement;
  all<T = any>(): Promise<{ results: T[] }>;
  run(): Promise<any>;
}

interface D1Database {
  prepare(sql: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<any[]>;
}

interface Env {
  PORTFOLIO_D1?: D1Database;
  SYNC_SECRET?: string;
}

const COUNTRY_NAMES: Record<string, { name: string; flag: string }> = {
  SV: { name: 'El Salvador', flag: '🇸🇻' },
  US: { name: 'Estados Unidos', flag: '🇺🇸' },
  MX: { name: 'México', flag: '🇲🇽' },
  ES: { name: 'España', flag: '🇪🇸' },
  GT: { name: 'Guatemala', flag: '🇬🇹' },
  HN: { name: 'Honduras', flag: '🇭🇳' },
  CR: { name: 'Costa Rica', flag: '🇨🇷' },
  NI: { name: 'Nicaragua', flag: '🇳🇮' },
  PA: { name: 'Panamá', flag: '🇵🇦' },
  CO: { name: 'Colombia', flag: '🇨🇴' },
  AR: { name: 'Argentina', flag: '🇦🇷' },
  CL: { name: 'Chile', flag: '🇨🇱' },
  PE: { name: 'Perú', flag: '🇵🇪' },
  EC: { name: 'Ecuador', flag: '🇪🇨' },
  DO: { name: 'Rep. Dominicana', flag: '🇩🇴' },
  PR: { name: 'Puerto Rico', flag: '🇵🇷' },
  DE: { name: 'Alemania', flag: '🇩🇪' },
  FR: { name: 'Francia', flag: '🇫🇷' },
  GB: { name: 'Reino Unido', flag: '🇬🇧' },
  CA: { name: 'Canadá', flag: '🇨🇦' },
  BR: { name: 'Brasil', flag: '🇧🇷' },
  VE: { name: 'Venezuela', flag: '🇻🇪' },
  UY: { name: 'Uruguay', flag: '🇺🇾' },
  PY: { name: 'Paraguay', flag: '🇵🇾' },
  BO: { name: 'Bolivia', flag: '🇧🇴' },
  IT: { name: 'Italia', flag: '🇮🇹' },
  PT: { name: 'Portugal', flag: '🇵🇹' },
  JP: { name: 'Japón', flag: '🇯🇵' }
};

const countryCodeToFlag = (code: string): string => {
  if (!/^[A-Z]{2}$/.test(code)) return '🌍';
  return String.fromCodePoint(...[...code].map((c) => 0x1f1e6 - 65 + c.charCodeAt(0)));
};

const corsHeaders = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, x-sync-key',
  'Cache-Control': 'no-store'
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: corsHeaders });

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

const ensureTable = async (db: D1Database) => {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS portfolio_analytics_counters (
        metric_key TEXT PRIMARY KEY,
        category TEXT NOT NULL,
        label TEXT,
        count INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL
      )`
    )
    .run();
};

const incrStmt = (
  db: D1Database,
  key: string,
  category: string,
  label: string,
  delta: number,
  now: string
) =>
  db
    .prepare(
      `INSERT INTO portfolio_analytics_counters (metric_key, category, label, count, updated_at)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(metric_key) DO UPDATE SET
         count = count + excluded.count,
         label = COALESCE(excluded.label, label),
         updated_at = excluded.updated_at`
    )
    .bind(key, category, label, delta, now);

export const onRequestOptions = async () => new Response(null, { headers: corsHeaders });

// ---------------------------------------------------------------- GET (solo admin)
export const onRequestGet = async (context: { env: Env; request: Request }) => {
  const { env, request } = context;

  if (!isAuthorized(env, request)) {
    return json({ success: false, status: 'unauthorized', message: 'No autorizado' }, 401);
  }

  if (!env.PORTFOLIO_D1) {
    return json({ success: false, bound: false, status: 'unbound' });
  }

  try {
    await ensureTable(env.PORTFOLIO_D1);
    const { results } = await env.PORTFOLIO_D1.prepare(
      'SELECT metric_key, category, label, count, updated_at FROM portfolio_analytics_counters'
    ).all<any>();

    const data = {
      totalPageViews: 0,
      uniqueVisitors: 0,
      totalSiteClicks: 0,
      totalProjectViews: 0,
      totalContactClicks: 0,
      projectViewsMap: {} as Record<string, number>,
      deviceBreakdown: { desktop: 0, mobile: 0, tablet: 0 },
      countryBreakdown: {} as Record<string, { name: string; flag: string; count: number }>,
      dailyVisits: {} as Record<string, number>,
      lastUpdated: new Date().toISOString()
    };

    let latest = '';

    for (const row of results || []) {
      const key = String(row.metric_key || '');
      const cat = String(row.category || '');
      const count = Number(row.count || 0);
      const upd = String(row.updated_at || '');
      if (upd > latest) latest = upd;

      if (cat === 'global') {
        if (key === 'global:pageviews') data.totalPageViews = count;
        else if (key === 'global:unique_visitors') data.uniqueVisitors = count;
        else if (key === 'global:site_clicks') data.totalSiteClicks = count;
        else if (key === 'global:project_views') data.totalProjectViews = count;
        else if (key === 'global:contact_clicks') data.totalContactClicks = count;
      } else if (cat === 'device') {
        const dev = key.replace('device:', '');
        if (dev === 'desktop' || dev === 'mobile' || dev === 'tablet') {
          data.deviceBreakdown[dev] = count;
        }
      } else if (cat === 'country') {
        const code = key.replace('country:', '').toUpperCase();
        const meta = COUNTRY_NAMES[code] || {
          name: row.label || code,
          flag: countryCodeToFlag(code)
        };
        data.countryBreakdown[code] = {
          name: meta.name,
          flag: meta.flag,
          count
        };
      } else if (cat === 'project') {
        const projId = key.replace('project:', '');
        if (projId) data.projectViewsMap[projId] = count;
      } else if (cat === 'day') {
        const day = key.replace('day:', '');
        if (day) data.dailyVisits[day] = count;
      }
    }

    if (latest) data.lastUpdated = latest;

    return json({ success: true, bound: true, source: 'd1', data });
  } catch (e: any) {
    console.error('D1 Analytics Read Error:', e);
    return json({ success: false, error: String(e) }, 500);
  }
};

// ---------------------------------------------------------------- POST (público: telemetría real)
export const onRequestPost = async (context: { env: Env; request: Request }) => {
  const { env, request } = context;

  if (!env.PORTFOLIO_D1) {
    return json({ success: false, bound: false, status: 'unbound' }, 200);
  }

  let body: any;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, message: 'JSON inválido' }, 400);
  }

  const event = String(body?.event || '');
  const now = new Date().toISOString();
  const today = now.split('T')[0];

  // Geolocalización nativa en el edge de Cloudflare (cero APIs externas)
  const cf = (request as any).cf;
  const rawCountry = typeof cf?.country === 'string' ? cf.country.toUpperCase() : '';
  const countryCode = /^[A-Z]{2}$/.test(rawCountry) && rawCountry !== 'XX' && rawCountry !== 'T1'
    ? rawCountry
    : '';

  const db = env.PORTFOLIO_D1;
  const stmts: D1PreparedStatement[] = [];

  if (event === 'pageview') {
    stmts.push(incrStmt(db, 'global:pageviews', 'global', 'Pageviews', 1, now));
    stmts.push(incrStmt(db, `day:${today}`, 'day', today, 1, now));

    if (body?.isNewVisitor === true) {
      stmts.push(incrStmt(db, 'global:unique_visitors', 'global', 'Unique Visitors', 1, now));
    }

    const dev = String(body?.device || 'desktop');
    if (dev === 'desktop' || dev === 'mobile' || dev === 'tablet') {
      stmts.push(incrStmt(db, `device:${dev}`, 'device', dev, 1, now));
    }

    if (countryCode) {
      const countryName = COUNTRY_NAMES[countryCode]?.name || countryCode;
      stmts.push(incrStmt(db, `country:${countryCode}`, 'country', countryName, 1, now));
    }
  } else if (event === 'clicks') {
    const rawCount = Number(body?.count || 1);
    const delta = Math.max(1, Math.min(100, Math.floor(Number.isFinite(rawCount) ? rawCount : 1)));
    stmts.push(incrStmt(db, 'global:site_clicks', 'global', 'Site Clicks', delta, now));
  } else if (event === 'project_view') {
    const projectId = String(body?.projectId || '').trim().slice(0, 100);
    if (!projectId) {
      return json({ success: false, message: 'projectId requerido' }, 400);
    }
    stmts.push(incrStmt(db, 'global:project_views', 'global', 'Project Views', 1, now));
    stmts.push(incrStmt(db, `project:${projectId}`, 'project', projectId, 1, now));
  } else if (event === 'contact_click') {
    stmts.push(incrStmt(db, 'global:contact_clicks', 'global', 'Contact Clicks', 1, now));
  } else {
    return json({ success: false, message: 'Evento inválido' }, 400);
  }

  try {
    await ensureTable(db);
    if (stmts.length > 0) await db.batch(stmts);
    return json({ success: true, event, country: countryCode || null });
  } catch (e: any) {
    console.error('D1 Analytics Write Error:', e);
    return json({ success: false, error: String(e) }, 500);
  }
};
