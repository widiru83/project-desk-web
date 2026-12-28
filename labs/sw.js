const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '0d452a6-labs';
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
, "./assets/index-Dy8kxzmu.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-B_-gL42a.js"
, "./assets/index-COzAgx6o.js"
, "./assets/aiComparisonService-Dp6W-WWW.js"
, "./assets/UserManual-BX9DAykA.js"
, "./assets/WbsWhatsAppReportModal-RNjxgtux.js"
, "./assets/DashboardView-DGCKYSiK.js"
, "./assets/TaskTableView-BsjxnO9w.js"
, "./assets/GanttView-DGIerNG0.js"
, "./assets/CalendarView-DQPp7b-o.js"
, "./assets/SCurveChart-CJXFfAH_.js"
, "./assets/KanbanView-CIE8XRwA.js"
, "./assets/LogbookView-mZ2rULXl.js"
, "./assets/TimeTrackingAndKpiView-BOQOBoxW.js"
, "./assets/CostManagementView-D4N-6nEU.js"
, "./assets/RiskView-BYKiu6OO.js"
, "./assets/BusinessObjectivesView-Dhdf__sS.js"
, "./assets/AssetManagementView-DaryCqFM.js"
, "./assets/ProjectDocumentsView-DkRUcEtQ.js"
, "./assets/DataPortabilityView-CvKjoBrH.js"
, "./assets/SettingsView-Bk9sWAJy.js"
, "./assets/UserManagementView-DHVtXOoh.js"
, "./assets/PortfolioDashboardView-YTn0Uo8v.js"
, "./assets/CollapsibleSection-COb90z-K.js"
, "./assets/ChangeRequestsView-CAVYzw_q.js"
, "./assets/TablePagination-DS8rXoP8.js"
, "./assets/CopilotView-DJ7TzGKD.js"
, "./assets/qwenCopilotEngine-CuwYnY_W.js"
, "./assets/scurveEngine-Daaanl1P.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-BjRwuwst.js"
, "./assets/WebReportCenter-DQMi6rmS.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-7tFhA0UK.js"
, "./assets/ProductDiscoveryPanel-B37Yqy7v.js"
, "./assets/productDiscoveryStorageService-Cxff2JTL.js"
, "./assets/agileAnalyticsEngine-DKYYqpKn.js"
, "./assets/agileTeamStorageService-CfKuHLCb.js"
, "./assets/ebmStorageService-CDYBB2sC.js"
, "./assets/portfolioIntelligenceStorageService-BSRvOoRO.js"
, "./assets/executiveGovernanceStorageService-Cf8RS8kz.js"
, "./assets/benefitsRealizationStorageService-CnMW3bVt.js"
, "./assets/productPlanningStorageService-DcQRqzRr.js"
, "./assets/productGrowthStorageService-D2XeB9H5.js"
, "./assets/eriWorkloadEngine-OgcpeOEr.js"
, "./assets/eriSkillsAndForecastEngine-DzIXeOtY.js"
, "./assets/eriGovernanceAndOptEngine-CvrjbI7U.js"
, "./assets/eriExecutiveCommandEngine-D7qpIuLL.js"
, "./assets/resourceStorageService-94xP6kRx.js"
, "./assets/operationalStorageService-D7CznTvB.js"
, "./assets/operationalIntelligenceEngine-vcgvkYzY.js"
, "./assets/qualityStorageService-_LHpOtPn.js"
, "./assets/SprintBurnVelocityPanel-CimTjScS.js"
, "./assets/ProductPlanningPanel-CfBEQWOo.js"
, "./assets/ProductGrowthPanel-DRtSUQ22.js"
, "./assets/ImportModal-BWerkFcO.js"
, "./assets/ScrumFoundationPanel-RskJq2Lf.js"
, "./assets/AgileAnalyticsDashboard-CeJNz1V2.js"
, "./assets/TeamEffectivenessPanel-CKmDkzqT.js"
, "./assets/ValueAgilityPanel-C-GCHqSw.js"
, "./assets/ResourceIntelligencePanel-ByHX20dg.js"
, "./assets/operationalI18n-2NCPFz2t.js"
, "./assets/OperationalFoundationPanel-Ctjh5U3C.js"
, "./assets/StrategicPmoPanel-CXr8UMPJ.js"
, "./assets/ExecutiveCommandPanel-ClwLekt9.js"
, "./assets/BenefitsRealizationPanel-SvsWs9fO.js"
, "./assets/VerticalIntegrationPanel-BCCRyJeU.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-QXczEOuq.js"
, "./assets/ExecutiveResourceCommandPanel-TJmU9btd.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-Cvba4Jgc.js"
, "./assets/QualityImprovementPanel-6nupwpxz.js"
, "./assets/IndustryTemplatePanel-pwvJS58a.js"
, "./assets/WorkforceForecastPanel-dMdoBLmQ.js"
, "./assets/ResourceGovernancePanel-BXmpUlBJ.js"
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
