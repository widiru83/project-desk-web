const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = 'd74435f-stable';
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
, "./assets/index-BQjUGdD6.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-BhwTBNc_.js"
, "./assets/index-DKm0GEp5.js"
, "./assets/aiComparisonService-FoqhOD5K.js"
, "./assets/UserManual-Ch_yGo7W.js"
, "./assets/DashboardView-BTADblas.js"
, "./assets/TaskTableView-wYgeCu1l.js"
, "./assets/GanttView-AlNSmSdV.js"
, "./assets/CalendarView-BuLyiIVs.js"
, "./assets/SCurveChart-CGHz7IhK.js"
, "./assets/KanbanView-x14xm6lq.js"
, "./assets/LogbookView-DE7QLne0.js"
, "./assets/TimeTrackingAndKpiView-dNFbZcYY.js"
, "./assets/CostManagementView-ByYS6gJm.js"
, "./assets/RiskView-JBwhaBRb.js"
, "./assets/BusinessObjectivesView-CYplP_wq.js"
, "./assets/AssetManagementView-BibmPaip.js"
, "./assets/ProjectDocumentsView-C9E53TSz.js"
, "./assets/DataPortabilityView-BFYPpr3w.js"
, "./assets/SettingsView-B1hzUj9x.js"
, "./assets/UserManagementView-CxBfNZaE.js"
, "./assets/PortfolioDashboardView-NOJS-smz.js"
, "./assets/CollapsibleSection-BbBhgAba.js"
, "./assets/ChangeRequestsView-BrwJTnv6.js"
, "./assets/TablePagination-CXIRFBpR.js"
, "./assets/CopilotView-8-p5DsPf.js"
, "./assets/qwenCopilotEngine-Bb7B2fQZ.js"
, "./assets/scurveEngine-Cg-4VmkQ.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-DK_7jItw.js"
, "./assets/WebReportCenter-D_Ss0BWv.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-BBSvOcFp.js"
, "./assets/ProductDiscoveryPanel-Bk_rSHm5.js"
, "./assets/productDiscoveryStorageService-r_K1gOdY.js"
, "./assets/ProductPlanningPanel-6Hl0yjCo.js"
, "./assets/productPlanningStorageService-B_Deooj9.js"
, "./assets/agileAnalyticsEngine-1McJiAMk.js"
, "./assets/agileTeamStorageService-C9vUKWr4.js"
, "./assets/ebmStorageService-5XR3DNmH.js"
, "./assets/portfolioIntelligenceStorageService-Dp5dUQSh.js"
, "./assets/executiveGovernanceStorageService-DE3IvHvO.js"
, "./assets/benefitsRealizationStorageService-C5IcxkF0.js"
, "./assets/productGrowthStorageService-Dc0DBcU4.js"
, "./assets/eriWorkloadEngine-JSQK-Mht.js"
, "./assets/eriSkillsAndForecastEngine-BZG89Uk4.js"
, "./assets/eriGovernanceAndOptEngine-DzjZSvgz.js"
, "./assets/eriExecutiveCommandEngine-BouNGJ6O.js"
, "./assets/resourceStorageService-DI7C6jwD.js"
, "./assets/operationalStorageService-DHadpo86.js"
, "./assets/operationalIntelligenceEngine-CIuVtRsR.js"
, "./assets/qualityStorageService-69Tas59K.js"
, "./assets/SprintBurnVelocityPanel-CE7R9Wv7.js"
, "./assets/ProductGrowthPanel-6oGV7quD.js"
, "./assets/ImportModal-D3fbKZKR.js"
, "./assets/ScrumFoundationPanel-B_4RalO9.js"
, "./assets/AgileAnalyticsDashboard-iSzynnHX.js"
, "./assets/TeamEffectivenessPanel-CYu3yHEb.js"
, "./assets/ValueAgilityPanel-BUL3GEvh.js"
, "./assets/ResourceIntelligencePanel-DVnrbdM3.js"
, "./assets/operationalI18n-wB6MTiGr.js"
, "./assets/OperationalFoundationPanel-BXEgy693.js"
, "./assets/StrategicPmoPanel-DRehjaqw.js"
, "./assets/ExecutiveCommandPanel-B02l1fVM.js"
, "./assets/BenefitsRealizationPanel-BBXuskqb.js"
, "./assets/VerticalIntegrationPanel-dWIy_KaE.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-DYzo3np4.js"
, "./assets/ExecutiveResourceCommandPanel-BGDC5Bmt.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-ChTfpQel.js"
, "./assets/QualityImprovementPanel-BF1vlIbg.js"
, "./assets/IndustryTemplatePanel-BpcGev7D.js"
, "./assets/WorkforceForecastPanel-CQ1Tm8E7.js"
, "./assets/ResourceGovernancePanel-C8CSCtQT.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-DeDZdNxK.js"
, "./assets/resourceOptimizationWorker-9vQD48pW.js"
, "./assets/reportWorker-DA02FenE.js"
, "./assets/importWorker-Cgm8iA3Y.js"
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
