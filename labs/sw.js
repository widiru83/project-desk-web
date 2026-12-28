const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = 'ead6902-labs';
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
, "./assets/index-C1gFI37u.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-B_-gL42a.js"
, "./assets/index-D-y1d5R-.js"
, "./assets/aiComparisonService-CJC1tUVV.js"
, "./assets/UserManual-Bq514zjY.js"
, "./assets/DashboardView-bbZst086.js"
, "./assets/TaskTableView-gMvQHdW8.js"
, "./assets/GanttView-CtCV12ej.js"
, "./assets/CalendarView-DQPp7b-o.js"
, "./assets/SCurveChart-7-lcHy_Z.js"
, "./assets/KanbanView-DID-HsST.js"
, "./assets/LogbookView-mZ2rULXl.js"
, "./assets/TimeTrackingAndKpiView-CZFyEwun.js"
, "./assets/CostManagementView-BWcZwHKX.js"
, "./assets/RiskView-BYKiu6OO.js"
, "./assets/BusinessObjectivesView-Dhdf__sS.js"
, "./assets/AssetManagementView-DaryCqFM.js"
, "./assets/ProjectDocumentsView-VDv2uaVE.js"
, "./assets/DataPortabilityView-B0CO2CHO.js"
, "./assets/SettingsView-EwIE7jUU.js"
, "./assets/UserManagementView-DHVtXOoh.js"
, "./assets/PortfolioDashboardView-CnNVlD7V.js"
, "./assets/CollapsibleSection-COb90z-K.js"
, "./assets/ChangeRequestsView-CAVYzw_q.js"
, "./assets/TablePagination-DS8rXoP8.js"
, "./assets/CopilotView-DlnGrmmI.js"
, "./assets/qwenCopilotEngine-DydSdVpu.js"
, "./assets/scurveEngine-CGxkhjUf.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-Bcj2QgKi.js"
, "./assets/WebReportCenter-BzhH_zlx.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-0ZF9Ao1y.js"
, "./assets/ProductDiscoveryPanel-DDjB30N2.js"
, "./assets/productDiscoveryStorageService-B_0PaaQU.js"
, "./assets/ProductPlanningPanel-mGXXFyit.js"
, "./assets/productPlanningStorageService-BCNvrrEa.js"
, "./assets/agileAnalyticsEngine-DKmKbBmD.js"
, "./assets/agileTeamStorageService-C00jJVeg.js"
, "./assets/ebmStorageService-C77n7dAA.js"
, "./assets/portfolioIntelligenceStorageService-w8J71gZD.js"
, "./assets/executiveGovernanceStorageService-BSlqSS-3.js"
, "./assets/benefitsRealizationStorageService-BCd2vt_G.js"
, "./assets/productGrowthStorageService-CB3akKak.js"
, "./assets/eriWorkloadEngine-BumoBM2r.js"
, "./assets/eriSkillsAndForecastEngine-CKYngAvQ.js"
, "./assets/eriGovernanceAndOptEngine-CqXP5bUt.js"
, "./assets/eriExecutiveCommandEngine-B_B1Dsrf.js"
, "./assets/resourceStorageService-CNYSef5m.js"
, "./assets/operationalStorageService-CaZdNGkj.js"
, "./assets/operationalIntelligenceEngine-DVjLRdXB.js"
, "./assets/qualityStorageService-DJcDY6Qu.js"
, "./assets/SprintBurnVelocityPanel-BIKB-tEY.js"
, "./assets/ProductGrowthPanel-BysGHOu-.js"
, "./assets/ImportModal-BairyrsN.js"
, "./assets/ScrumFoundationPanel-CEJCLUa1.js"
, "./assets/AgileAnalyticsDashboard-rDcINlOv.js"
, "./assets/TeamEffectivenessPanel-BvsrVxv7.js"
, "./assets/ValueAgilityPanel-B2vLuWyL.js"
, "./assets/ResourceIntelligencePanel-iQwNvIfj.js"
, "./assets/operationalI18n-DZIjt9OH.js"
, "./assets/OperationalFoundationPanel-BHHNtdK8.js"
, "./assets/StrategicPmoPanel-B7sbqRgt.js"
, "./assets/ExecutiveCommandPanel-DmpPL7jT.js"
, "./assets/BenefitsRealizationPanel-BQVNQ2n3.js"
, "./assets/VerticalIntegrationPanel-DKf3KwN6.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-CF1cVPCk.js"
, "./assets/ExecutiveResourceCommandPanel-2jFuRYIx.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-BoCRXWv1.js"
, "./assets/QualityImprovementPanel-BNJD8vXe.js"
, "./assets/IndustryTemplatePanel-BZC4GzWe.js"
, "./assets/WorkforceForecastPanel-MbCZwOxp.js"
, "./assets/ResourceGovernancePanel-C7yWutM8.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-CpKGr4p6.js"
, "./assets/resourceOptimizationWorker-DYJ9tb1s.js"
, "./assets/importWorker-Cgm8iA3Y.js"
, "./assets/reportWorker-DILLuCq6.js"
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
