const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '04bc018-stable';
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
, "./assets/index-LrD_56ij.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-VOe_s_cG.js"
, "./assets/index-Aawl4ki8.js"
, "./assets/aiComparisonService-jFNIV5vr.js"
, "./assets/UserManual-t-Ai0M5N.js"
, "./assets/DashboardView-BHosUSLw.js"
, "./assets/TaskTableView-DYgCtxyL.js"
, "./assets/GanttView-BEUJVYnf.js"
, "./assets/CalendarView-0jZQlnEB.js"
, "./assets/SCurveChart-ByWzvrnC.js"
, "./assets/KanbanView-DRUJqGsY.js"
, "./assets/LogbookView-DM6JagBe.js"
, "./assets/TimeTrackingAndKpiView-6njnoMwl.js"
, "./assets/CostManagementView-Xqkf7xbN.js"
, "./assets/RiskView-BsFshR5c.js"
, "./assets/BusinessObjectivesView-D3JcAxHR.js"
, "./assets/AssetManagementView-DwQd16h7.js"
, "./assets/ProjectDocumentsView-DJVsuxfB.js"
, "./assets/DataPortabilityView-B3CEaoIf.js"
, "./assets/SettingsView-CoYtcK2C.js"
, "./assets/UserManagementView-zxsg2B5g.js"
, "./assets/PortfolioDashboardView-BpVCCzh4.js"
, "./assets/CollapsibleSection-Dyw29tVi.js"
, "./assets/ChangeRequestsView-CyqCvkIL.js"
, "./assets/TablePagination--z0VJx0K.js"
, "./assets/CopilotView-DYXUUA-h.js"
, "./assets/qwenCopilotEngine-VxbRMq81.js"
, "./assets/scurveEngine-BBJz61_j.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-RTv6ur_e.js"
, "./assets/WebReportCenter-DDHwETpC.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-B2gOZ0vd.js"
, "./assets/ProductDiscoveryPanel-Byt1A7Ff.js"
, "./assets/productDiscoveryStorageService-D05EkZN4.js"
, "./assets/ProductPlanningPanel-Dh54YDdO.js"
, "./assets/productPlanningStorageService-BsK3MHsl.js"
, "./assets/agileAnalyticsEngine-_-gF6bx0.js"
, "./assets/agileTeamStorageService-CINpuPsu.js"
, "./assets/ebmStorageService-Z4QlXCjg.js"
, "./assets/portfolioIntelligenceStorageService-Ca5sO0wk.js"
, "./assets/executiveGovernanceStorageService-CWBIyz5Y.js"
, "./assets/benefitsRealizationStorageService-BYIAWxXl.js"
, "./assets/productGrowthStorageService-C6SSij3Q.js"
, "./assets/eriWorkloadEngine-0n9uwGtv.js"
, "./assets/eriSkillsAndForecastEngine-DtQyrqhX.js"
, "./assets/eriGovernanceAndOptEngine-ClK5PGJ-.js"
, "./assets/eriExecutiveCommandEngine-QgZCNhYX.js"
, "./assets/resourceStorageService-Bh1DDI5K.js"
, "./assets/operationalStorageService-DVPDKaIT.js"
, "./assets/operationalIntelligenceEngine-CgrGZAID.js"
, "./assets/qualityStorageService-BGflHB_K.js"
, "./assets/SprintBurnVelocityPanel-X1e4zm61.js"
, "./assets/ProductGrowthPanel-BwPQg3fk.js"
, "./assets/ImportModal-Bt3WIzHy.js"
, "./assets/ScrumFoundationPanel-DiVvbC4e.js"
, "./assets/AgileAnalyticsDashboard-BMCC8VVq.js"
, "./assets/TeamEffectivenessPanel-NR57jjfB.js"
, "./assets/ValueAgilityPanel-B2KvmvWO.js"
, "./assets/ResourceIntelligencePanel-C4hFLT9D.js"
, "./assets/operationalI18n-IfHya5w_.js"
, "./assets/OperationalFoundationPanel-eBP3QMnx.js"
, "./assets/StrategicPmoPanel-DU7llZmU.js"
, "./assets/ExecutiveCommandPanel-BVMiGRj_.js"
, "./assets/BenefitsRealizationPanel-DfYrnZGe.js"
, "./assets/VerticalIntegrationPanel-CaH8r45j.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-e7bVZdZi.js"
, "./assets/ExecutiveResourceCommandPanel-cIXPxR8G.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-Cs70mHgf.js"
, "./assets/QualityImprovementPanel-STgPVNWG.js"
, "./assets/IndustryTemplatePanel-bhT8BUBj.js"
, "./assets/WorkforceForecastPanel-B286PI5z.js"
, "./assets/ResourceGovernancePanel-2FWA4WOL.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-DeDZdNxK.js"
, "./assets/resourceOptimizationWorker-9vQD48pW.js"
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
