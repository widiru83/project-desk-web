const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '4a58d60-stable';
const CACHE_NAME = CACHE_PREFIX + ':' + BUILD_ID;
const AI_RUNTIME_CACHE = CACHE_PREFIX + ':ai-runtime-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.png',
  './pwa-192x192.png',
  './pwa-512x512.png'
  , "./assets/project-desk-icon-Dh_qYnAx.png"
, "./assets/index-BcWW3kaV.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-B74GFqNv.js"
, "./assets/index-FWSiSUWa.js"
, "./assets/DashboardView-DpXthECa.js"
, "./assets/TaskTableView-CYPipLOO.js"
, "./assets/GanttView-tyim_Yo2.js"
, "./assets/CalendarView-BIiDtLgp.js"
, "./assets/SCurveChart-CwNsxx2v.js"
, "./assets/KanbanView-CAJyeMnb.js"
, "./assets/LogbookView-BWMP7VBZ.js"
, "./assets/TimeTrackingAndKpiView-DWGJ_3QW.js"
, "./assets/CostManagementView-BQSC15Q-.js"
, "./assets/RiskView-CRH_U6d0.js"
, "./assets/BusinessObjectivesView-BS7AOnJl.js"
, "./assets/AssetManagementView-DM0XuE22.js"
, "./assets/ProjectDocumentsView-sZCeAzj8.js"
, "./assets/DataPortabilityView-Cq1SUbQJ.js"
, "./assets/SettingsView-CLHGHdXh.js"
, "./assets/UserManagementView-CngC5ZHJ.js"
, "./assets/PortfolioDashboardView-CgwYpzTS.js"
, "./assets/CollapsibleSection-CbnyBpXy.js"
, "./assets/ChangeRequestsView-BSrcO4Qr.js"
, "./assets/TablePagination-DQGMu0TY.js"
, "./assets/CopilotView-DQCYbu98.js"
, "./assets/StakeholdersView-BPHkG6-V.js"
, "./assets/WebReportCenter-KPpkUidI.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ImportModal-COOYy9Qv.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-DeDZdNxK.js"
, "./assets/importWorker-Cgm8iA3Y.js"
, "./assets/reportWorker-DA02FenE.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith(CACHE_PREFIX + ':') && k !== CACHE_NAME && k !== AI_RUNTIME_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Never cache local API, localhost Ollama/vLLM, or SSE streams
  if (url.pathname.includes('/api/') || (url.origin !== self.location.origin && (url.hostname === '127.0.0.1' || url.hostname === 'localhost'))) {
    return;
  }

  if (url.origin !== self.location.origin) return;
  const appPath = new URL(self.registration.scope).pathname;
  const relativePath = url.pathname.slice(appPath.length);
  // Receiver configuration is never precached or served stale. It is requested only after opt-in.
  if (relativePath === 'usage-config.json') return;
  // Do not intercept a nested app (e.g. Labs under a Stable preview scope).
  if (!url.pathname.startsWith(appPath) || (relativePath.includes('/') && !relativePath.startsWith('assets/'))) return;
  if (req.mode === 'navigate' && relativePath && relativePath !== 'index.html') return;

  // Serve the active release as a unit. A waiting update activates only after save.
  if (req.mode === 'navigate') {
    event.respondWith(caches.open(CACHE_NAME).then(async cache => (await cache.match('./index.html')) || fetch(req)));
    return;
  }

  // Immutable hashed Vite assets (/assets/*): pure Cache-First for maximum offline speed
  if (url.pathname.includes('/assets/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(cache => cache.match(req)).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  // Other same-origin static files: stale-while-revalidate
  event.respondWith(
    caches.open(CACHE_NAME).then(cache => cache.match(req)).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});

self.addEventListener('message', event => {
  if (event.data?.type === 'ACTIVATE_UPDATE') self.skipWaiting();
  if (event.data?.type === 'CHECK_OFFLINE_STATUS' && event.ports[0]) {
    event.waitUntil((async () => {
      try {
        const cache=await caches.open(CACHE_NAME);
        const found=await Promise.all(CORE_ASSETS.map(async asset => ({asset,exists:!!(await cache.match(new URL(asset,self.registration.scope).href))})));
        const missing=found.filter(item=>!item.exists).map(item=>item.asset);
        event.ports[0].postMessage({type:'OFFLINE_STATUS',build:BUILD_ID,total:CORE_ASSETS.length,missing,ready:missing.length===0});
      } catch {event.ports[0].postMessage({type:'OFFLINE_STATUS',build:BUILD_ID,total:CORE_ASSETS.length,missing:['Cache inspection failed'],ready:false});}
    })());
  }
});
