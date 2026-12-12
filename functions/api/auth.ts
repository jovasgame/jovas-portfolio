// Login server-side para el dashboard.
//
// Variables de entorno en Cloudflare Pages (Settings > Environment variables):
//  - ADMIN_USERNAME:      usuario del dashboard
//  - ADMIN_PASSWORD:      contraseña en texto plano (opcional si se usa ADMIN_PASSWORD_HASH)
//  - ADMIN_PASSWORD_HASH: hash SHA-256 hex de la contraseña (recomendado, evita texto plano)
//  - SYNC_SECRET:         token aleatorio devuelto tras login válido; el cliente lo envía
//                         como header `x-sync-key` en POST /api/portfolio y endpoints admin.

interface Env {
  ADMIN_USERNAME?: string;
  ADMIN_PASSWORD?: string;
  ADMIN_PASSWORD_HASH?: string;
  SYNC_SECRET?: string;
}

const corsHeaders = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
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

const sha256Hex = async (input: string): Promise<string> => {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

const isServerAuthConfigured = (env: Env): boolean =>
  Boolean(env.ADMIN_USERNAME && (env.ADMIN_PASSWORD || env.ADMIN_PASSWORD_HASH));

export const onRequestOptions = async () => new Response(null, { headers: corsHeaders });

// GET: informa si el servidor tiene autenticación configurada (metadato público seguro)
export const onRequestGet = async (context: { env: Env }) => {
  const { env } = context;
  return json({
    configured: isServerAuthConfigured(env),
    syncProtected: Boolean(env.SYNC_SECRET)
  });
};

// POST: valida credenciales en el servidor y devuelve el token SYNC_SECRET
export const onRequestPost = async (context: { env: Env; request: Request }) => {
  const { env, request } = context;

  if (!isServerAuthConfigured(env)) {
    return json(
      {
        success: false,
        configured: false,
        message: 'Auth de servidor no configurada (faltan ADMIN_USERNAME y ADMIN_PASSWORD/ADMIN_PASSWORD_HASH en Pages env).'
      },
      503
    );
  }

  let body: any;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, configured: true, message: 'JSON inválido' }, 400);
  }

  const providedUser = String(body?.username || '').trim();
  const providedPass = String(body?.password || '');

  const userOk = timingSafeEqual(providedUser, env.ADMIN_USERNAME!);

  let passOk = false;
  if (env.ADMIN_PASSWORD) {
    passOk = timingSafeEqual(providedPass, env.ADMIN_PASSWORD);
  } else if (env.ADMIN_PASSWORD_HASH) {
    const hashed = await sha256Hex(providedPass);
    passOk = timingSafeEqual(hashed.toLowerCase(), env.ADMIN_PASSWORD_HASH.trim().toLowerCase());
  }

  if (userOk && passOk) {
    return json({
      success: true,
      configured: true,
      token: env.SYNC_SECRET || null
    });
  }

  return json(
    { success: false, configured: true, message: 'Credenciales inválidas' },
    401
  );
};
