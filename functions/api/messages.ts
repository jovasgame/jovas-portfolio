// API de mensajes de contacto — Cloudflare D1 (portfolio_messages).
// - POST: público (visitantes envían consultas desde el formulario oficial).
// - GET / PATCH / DELETE: protegidos por SYNC_SECRET (x-sync-key), solo Admin.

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

interface Env {
  PORTFOLIO_D1?: D1Database;
  SYNC_SECRET?: string;
}

const corsHeaders = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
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
      `CREATE TABLE IF NOT EXISTS portfolio_messages (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        project_type TEXT NOT NULL,
        budget TEXT,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL,
        read INTEGER NOT NULL DEFAULT 0
      )`
    )
    .run();
};

const formatDisplayDate = (iso: string): string => {
  try {
    return new Intl.DateTimeFormat('es-SV', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date(iso));
  } catch {
    return iso;
  }
};

export const onRequestOptions = async () => new Response(null, { headers: corsHeaders });

// ---------------------------------------------------------------- GET (solo admin)
export const onRequestGet = async (context: { env: Env; request: Request }) => {
  const { env, request } = context;

  if (!isAuthorized(env, request)) {
    return json({ success: false, status: 'unauthorized', message: 'No autorizado' }, 401);
  }

  if (!env.PORTFOLIO_D1) {
    return json({ success: false, bound: false, messages: [], status: 'unbound' });
  }

  try {
    await ensureTable(env.PORTFOLIO_D1);
    const { results } = await env.PORTFOLIO_D1.prepare(
      `SELECT id, name, email, project_type, budget, message, created_at, read
       FROM portfolio_messages
       ORDER BY created_at DESC
       LIMIT 200`
    ).all<any>();

    const messages = (results || []).map((row) => ({
      id: String(row.id),
      name: String(row.name),
      email: String(row.email),
      projectType: String(row.project_type),
      budget: row.budget ? String(row.budget) : 'No especificado',
      message: String(row.message),
      date: formatDisplayDate(String(row.created_at)),
      createdAt: String(row.created_at),
      read: Boolean(row.read)
    }));

    return json({ success: true, bound: true, messages });
  } catch (e: any) {
    console.error('D1 Messages Read Error:', e);
    return json({ success: false, error: String(e), messages: [] }, 500);
  }
};

// ---------------------------------------------------------------- POST (público: formulario de contacto)
export const onRequestPost = async (context: { env: Env; request: Request }) => {
  const { env, request } = context;

  let body: any;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, message: 'JSON inválido' }, 400);
  }

  // Honeypot anti-spam silencioso
  if (typeof body?.website === 'string' && body.website.trim().length > 0) {
    return json({ success: true, ignored: true });
  }

  const name = String(body?.name || '').trim().slice(0, 120);
  const email = String(body?.email || '').trim().slice(0, 160);
  const projectType = String(body?.projectType || 'Consulta General').trim().slice(0, 80);
  const budget = String(body?.budget || 'No especificado').trim().slice(0, 120);
  const message = String(body?.message || '').trim().slice(0, 4000);

  if (!name || !email || !message) {
    return json({ success: false, message: 'Nombre, correo y mensaje son obligatorios.' }, 400);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return json({ success: false, message: 'Correo electrónico inválido.' }, 400);
  }

  if (!env.PORTFOLIO_D1) {
    return json({ success: false, bound: false, status: 'unbound' }, 503);
  }

  try {
    await ensureTable(env.PORTFOLIO_D1);
    const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const now = new Date().toISOString();

    await env.PORTFOLIO_D1.prepare(
      `INSERT INTO portfolio_messages (id, name, email, project_type, budget, message, created_at, read)
       VALUES (?, ?, ?, ?, ?, ?, ?, 0)`
    )
      .bind(id, name, email, projectType, budget, message, now)
      .run();

    return json(
      {
        success: true,
        bound: true,
        data: {
          id,
          name,
          email,
          projectType,
          budget,
          message,
          date: formatDisplayDate(now),
          read: false
        }
      },
      201
    );
  } catch (e: any) {
    console.error('D1 Messages Write Error:', e);
    return json({ success: false, error: String(e) }, 500);
  }
};

// ---------------------------------------------------------------- PATCH (solo admin: marcar leído)
export const onRequestPatch = async (context: { env: Env; request: Request }) => {
  const { env, request } = context;

  if (!isAuthorized(env, request)) {
    return json({ success: false, status: 'unauthorized', message: 'No autorizado' }, 401);
  }

  if (!env.PORTFOLIO_D1) {
    return json({ success: false, bound: false, status: 'unbound' }, 503);
  }

  let body: any;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, message: 'JSON inválido' }, 400);
  }

  const id = String(body?.id || '').trim();
  const readVal = body?.read === false ? 0 : 1;
  if (!id) {
    return json({ success: false, message: 'ID requerido' }, 400);
  }

  try {
    await ensureTable(env.PORTFOLIO_D1);
    await env.PORTFOLIO_D1.prepare('UPDATE portfolio_messages SET read = ? WHERE id = ?')
      .bind(readVal, id)
      .run();
    return json({ success: true, id, read: Boolean(readVal) });
  } catch (e: any) {
    console.error('D1 Messages Patch Error:', e);
    return json({ success: false, error: String(e) }, 500);
  }
};

// ---------------------------------------------------------------- DELETE (solo admin)
export const onRequestDelete = async (context: { env: Env; request: Request }) => {
  const { env, request } = context;

  if (!isAuthorized(env, request)) {
    return json({ success: false, status: 'unauthorized', message: 'No autorizado' }, 401);
  }

  if (!env.PORTFOLIO_D1) {
    return json({ success: false, bound: false, status: 'unbound' }, 503);
  }

  const url = new URL(request.url);
  let id = url.searchParams.get('id') || '';
  if (!id) {
    try {
      const body: any = await request.json();
      id = String(body?.id || '').trim();
    } catch {}
  }

  if (!id) {
    return json({ success: false, message: 'ID requerido' }, 400);
  }

  try {
    await ensureTable(env.PORTFOLIO_D1);
    await env.PORTFOLIO_D1.prepare('DELETE FROM portfolio_messages WHERE id = ?').bind(id).run();
    return json({ success: true, id });
  } catch (e: any) {
    console.error('D1 Messages Delete Error:', e);
    return json({ success: false, error: String(e) }, 500);
  }
};
