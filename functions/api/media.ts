// Endpoint binario de medios desde Cloudflare D1 con caché agresivo en Cloudflare Edge.
// Evita descargar ~3.7 MB de strings base64 en el JSON inicial de /api/portfolio.
// URL: /api/media?table=projects|photos|settings&id=<id>&field=<field>[&idx=<n>][&v=<ts>]

interface D1PreparedStatement {
  bind(...values: any[]): D1PreparedStatement;
  first<T = any>(colName?: string): Promise<T | null>;
}

interface D1Database {
  prepare(sql: string): D1PreparedStatement;
}

interface Env {
  PORTFOLIO_D1?: D1Database;
}

const ALLOWED_TABLES: Record<string, { sql: string }> = {
  projects: { sql: 'SELECT data, updated_at FROM portfolio_projects WHERE id = ?' },
  photos: { sql: 'SELECT data, updated_at FROM portfolio_photos WHERE id = ?' },
  settings: { sql: 'SELECT data, updated_at FROM portfolio_settings WHERE key = ?' }
};

const ALLOWED_FIELDS = new Set([
  'imageUrl',
  'thumbnailUrl',
  'galleryUrls',
  'avatarUrl',
  'logoUrl',
  'metallicIconUrl',
  'heroBgUrl'
]);

const decodeBase64ToBytes = (b64: string): Uint8Array => {
  const binary = atob(b64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
};

export const onRequestGet = async (context: { env: Env; request: Request }) => {
  const { env, request } = context;

  if (!env.PORTFOLIO_D1) {
    return new Response('D1 unbound', { status: 503 });
  }

  const url = new URL(request.url);
  const table = url.searchParams.get('table') || '';
  const id = url.searchParams.get('id') || '';
  const field = url.searchParams.get('field') || '';
  const idxParam = url.searchParams.get('idx');

  const tableSpec = ALLOWED_TABLES[table];
  if (!tableSpec || !id || !ALLOWED_FIELDS.has(field)) {
    return new Response('Invalid media parameters', { status: 400 });
  }

  try {
    const row = await env.PORTFOLIO_D1.prepare(tableSpec.sql).bind(id).first<{ data: string; updated_at: string }>();
    if (!row || !row.data) {
      return new Response('Not found', { status: 404 });
    }

    const etag = `W/"m-${table}-${id}-${field}-${idxParam ?? ''}-${row.updated_at || ''}"`;
    if (request.headers.get('If-None-Match') === etag) {
      return new Response(null, {
        status: 304,
        headers: {
          ETag: etag,
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      });
    }

    const parsed = JSON.parse(row.data);
    let rawValue: unknown = parsed?.[field];

    if (field === 'galleryUrls') {
      const idx = Number(idxParam);
      if (!Array.isArray(rawValue) || !Number.isInteger(idx) || idx < 0 || idx >= rawValue.length) {
        return new Response('Gallery item not found', { status: 404 });
      }
      rawValue = rawValue[idx];
    }

    if (typeof rawValue !== 'string' || !rawValue.startsWith('data:image/')) {
      if (typeof rawValue === 'string' && (rawValue.startsWith('http://') || rawValue.startsWith('https://') || rawValue.startsWith('/'))) {
        return Response.redirect(new URL(rawValue, request.url).toString(), 302);
      }
      return new Response('Image not found', { status: 404 });
    }

    const match = rawValue.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      return new Response('Malformed data URL', { status: 422 });
    }

    const mimeType = match[1];
    const bytes = decodeBase64ToBytes(match[2]);

    return new Response(bytes, {
      status: 200,
      headers: {
        'Content-Type': mimeType,
        'Content-Length': String(bytes.byteLength),
        'Cache-Control': 'public, max-age=31536000, immutable',
        ETag: etag,
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (e: any) {
    console.error('Media serve error:', e);
    return new Response('Internal media error', { status: 500 });
  }
};
