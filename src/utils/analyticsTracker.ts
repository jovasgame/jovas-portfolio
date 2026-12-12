// Módulo de Analíticas Reales en Tiempo Real para Jovas Portfolio
// Envía telemetría real a Cloudflare D1 (/api/analytics) usando geolocalización nativa de Cloudflare Edge,
// manteniendo respaldo local para resiliencia offline.

export interface CountryStat {
  name: string;
  flag: string;
  count: number;
}

export interface AnalyticsData {
  totalPageViews: number;
  uniqueVisitors: number;
  totalSiteClicks: number;
  totalProjectViews: number;
  totalContactClicks: number;
  projectViewsMap: Record<string, number>;
  deviceBreakdown: {
    desktop: number;
    mobile: number;
    tablet: number;
  };
  countryBreakdown: Record<string, CountryStat>;
  dailyVisits: Record<string, number>;
  lastUpdated: string;
}

const STORAGE_KEY = 'jovas_portfolio_v5_analytics';
const VISITOR_ID_KEY = 'jovas_visitor_id';
const SYNC_TOKEN_KEY = 'jovas_portfolio_v5_final_sync_token';

const getInitialAnalytics = (): AnalyticsData => ({
  totalPageViews: 0,
  uniqueVisitors: 0,
  totalSiteClicks: 0,
  totalProjectViews: 0,
  totalContactClicks: 0,
  projectViewsMap: {},
  deviceBreakdown: { desktop: 0, mobile: 0, tablet: 0 },
  countryBreakdown: {},
  dailyVisits: {},
  lastUpdated: new Date().toISOString()
});

export const getStoredAnalytics = (): AnalyticsData => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...getInitialAnalytics(),
        ...parsed,
        deviceBreakdown: {
          ...getInitialAnalytics().deviceBreakdown,
          ...(parsed.deviceBreakdown || {})
        },
        countryBreakdown: parsed.countryBreakdown || {},
        projectViewsMap: parsed.projectViewsMap || {},
        dailyVisits: parsed.dailyVisits || {}
      };
    }
  } catch (err) {
    console.warn('Error al leer analíticas locales:', err);
  }
  return getInitialAnalytics();
};

export const saveStoredAnalytics = (data: AnalyticsData) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.warn('Error al guardar analíticas locales:', err);
  }
};

const getDeviceType = (): 'desktop' | 'mobile' | 'tablet' => {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent.toLowerCase();
  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
    return 'tablet';
  }
  if (/mobile|android|ip(hone|od)|iemobile|blackberry|kindle|silk-accelerated|(hpw|web)os|opera m(obi|ini)/i.test(ua)) {
    return 'mobile';
  }
  return 'desktop';
};

const getTodayKey = (): string => new Date().toISOString().split('T')[0];

const sendAnalyticsEvent = (payload: Record<string, unknown>, useBeacon = false) => {
  if (typeof window === 'undefined') return;
  try {
    const body = JSON.stringify(payload);
    if (useBeacon && typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'application/json' });
      navigator.sendBeacon('/api/analytics', blob);
      return;
    }
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true
    }).catch(() => {});
  } catch {
    // Telemetría silenciosa: nunca interrumpir la experiencia del visitante
  }
};

// Obtener analíticas reales globales desde Cloudflare D1 (para el AdminDashboard)
export const fetchCloudAnalytics = async (): Promise<{ data: AnalyticsData; source: 'd1' | 'local' }> => {
  try {
    const headers: Record<string, string> = {};
    try {
      const token = sessionStorage.getItem(SYNC_TOKEN_KEY);
      if (token) headers['x-sync-key'] = token;
    } catch {}

    const res = await fetch('/api/analytics', { headers });
    if (res.ok) {
      const json = await res.json();
      if (json?.success && json?.data) {
        const merged: AnalyticsData = {
          ...getInitialAnalytics(),
          ...json.data,
          deviceBreakdown: {
            ...getInitialAnalytics().deviceBreakdown,
            ...(json.data.deviceBreakdown || {})
          }
        };
        saveStoredAnalytics(merged);
        return { data: merged, source: 'd1' };
      }
    }
  } catch {
    // Fallback a almacenamiento local
  }
  return { data: getStoredAnalytics(), source: 'local' };
};

// Rastrear Clic Global con agrupación (batching) para proteger cuotas de D1
let pendingClicks = 0;
let clickFlushTimer: ReturnType<typeof setTimeout> | null = null;

const flushPendingClicks = (useBeacon = false) => {
  if (pendingClicks <= 0) return;
  const count = pendingClicks;
  pendingClicks = 0;
  if (clickFlushTimer) {
    clearTimeout(clickFlushTimer);
    clickFlushTimer = null;
  }
  sendAnalyticsEvent({ event: 'clicks', count }, useBeacon);
};

export const trackSiteClick = (): AnalyticsData => {
  const data = getStoredAnalytics();
  data.totalSiteClicks = (data.totalSiteClicks || 0) + 1;
  data.lastUpdated = new Date().toISOString();
  saveStoredAnalytics(data);

  pendingClicks += 1;
  if (pendingClicks >= 15) {
    flushPendingClicks(false);
  } else if (!clickFlushTimer) {
    clickFlushTimer = setTimeout(() => flushPendingClicks(false), 5000);
  }
  return data;
};

let isClickTrackerInitialized = false;
export const initGlobalClickTracker = () => {
  if (isClickTrackerInitialized || typeof window === 'undefined') return;
  isClickTrackerInitialized = true;

  window.addEventListener(
    'click',
    () => {
      trackSiteClick();
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      flushPendingClicks(true);
    }
  });

  window.addEventListener('pagehide', () => {
    flushPendingClicks(true);
  });
};

// Rastrear Vista de Página Principal (deduped por carga de pestaña para evitar doble conteo de StrictMode)
let pageViewTracked = false;
export const trackPageView = (): AnalyticsData => {
  const data = getStoredAnalytics();
  if (pageViewTracked) return data;
  pageViewTracked = true;

  const today = getTodayKey();
  const device = getDeviceType();

  let isNewVisitor = false;
  try {
    if (!localStorage.getItem(VISITOR_ID_KEY)) {
      const newVisitorId = `vid_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem(VISITOR_ID_KEY, newVisitorId);
      isNewVisitor = true;
    }
  } catch {}

  data.totalPageViews += 1;
  if (isNewVisitor) data.uniqueVisitors += 1;
  data.deviceBreakdown[device] = (data.deviceBreakdown[device] || 0) + 1;
  data.dailyVisits[today] = (data.dailyVisits[today] || 0) + 1;
  data.lastUpdated = new Date().toISOString();
  saveStoredAnalytics(data);

  sendAnalyticsEvent({ event: 'pageview', isNewVisitor, device });
  return data;
};

// Rastrear Apertura / Inspección de Proyecto
export const trackProjectView = (projectId: string): AnalyticsData => {
  if (!projectId) return getStoredAnalytics();
  const data = getStoredAnalytics();

  data.totalProjectViews += 1;
  data.projectViewsMap[projectId] = (data.projectViewsMap[projectId] || 0) + 1;
  data.lastUpdated = new Date().toISOString();
  saveStoredAnalytics(data);

  sendAnalyticsEvent({ event: 'project_view', projectId });
  return data;
};

// Rastrear Clic en Cotización / WhatsApp / Contacto
export const trackContactClick = (): AnalyticsData => {
  const data = getStoredAnalytics();
  data.totalContactClicks += 1;
  data.lastUpdated = new Date().toISOString();
  saveStoredAnalytics(data);

  sendAnalyticsEvent({ event: 'contact_click' });
  return data;
};
