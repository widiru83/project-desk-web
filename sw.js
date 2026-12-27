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
, "./assets/index-bqO_dMkA.js"
, "./assets/aiComparisonService-D5uhYWck.js"
, "./assets/UserManual-B9gjQGz8.js"
, "./assets/DashboardView-CYJq4ofX.js"
, "./assets/TaskTableView-MtTONDtS.js"
, "./assets/GanttView-BGax0KZE.js"
, "./assets/CalendarView-BuLyiIVs.js"
, "./assets/SCurveChart-DAfz-SYf.js"
, "./assets/KanbanView-C4zb3tKb.js"
, "./assets/LogbookView-DE7QLne0.js"
, "./assets/TimeTrackingAndKpiView-CutmLuLb.js"
, "./assets/CostManagementView-CPlzQPW-.js"
, "./assets/RiskView-JBwhaBRb.js"
, "./assets/BusinessObjectivesView-CYplP_wq.js"
, "./assets/AssetManagementView-BibmPaip.js"
, "./assets/ProjectDocumentsView-Vz5OWVl1.js"
, "./assets/DataPortabilityView-6cTyg30Y.js"
, "./assets/SettingsView-B8YZaQOs.js"
, "./assets/UserManagementView-CxBfNZaE.js"
, "./assets/PortfolioDashboardView-CN0m4MQu.js"
, "./assets/CollapsibleSection-BbBhgAba.js"
, "./assets/ChangeRequestsView-BrwJTnv6.js"
, "./assets/TablePagination-CXIRFBpR.js"
, "./assets/CopilotView-BnD_YbPh.js"
, "./assets/qwenCopilotEngine-CTkdkG59.js"
, "./assets/scurveEngine-2jSJg9js.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-DG87GXFY.js"
, "./assets/WebReportCenter-hN8VbM2d.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-YNGw973m.js"
, "./assets/ProductDiscoveryPanel-DJ1g60tL.js"
, "./assets/productDiscoveryStorageService-DCYvdCNG.js"
, "./assets/ProductPlanningPanel-WvhpJ5We.js"
, "./assets/productPlanningStorageService-DDgzqDYY.js"
, "./assets/agileAnalyticsEngine-D_nak37F.js"
, "./assets/agileTeamStorageService-J6DVauF2.js"
, "./assets/ebmStorageService-PcMbltG9.js"
, "./assets/portfolioIntelligenceStorageService-xeUouv4w.js"
, "./assets/executiveGovernanceStorageService-DQ9MtGQt.js"
, "./assets/benefitsRealizationStorageService-BIvBN_-d.js"
, "./assets/productGrowthStorageService-D74KcZih.js"
, "./assets/eriWorkloadEngine-kPq6aza0.js"
, "./assets/eriSkillsAndForecastEngine-w0RA7J_o.js"
, "./assets/eriGovernanceAndOptEngine-Cp13Gw2K.js"
, "./assets/eriExecutiveCommandEngine-C7jVGg8A.js"
, "./assets/resourceStorageService-i269CKH3.js"
, "./assets/operationalStorageService-DBCRzfPr.js"
, "./assets/operationalIntelligenceEngine-Bf9nws3h.js"
, "./assets/qualityStorageService-CY7cT1iY.js"
, "./assets/SprintBurnVelocityPanel-oGSUNlat.js"
, "./assets/ProductGrowthPanel-DapWDpck.js"
, "./assets/ImportModal-DOW5_lV1.js"
, "./assets/ScrumFoundationPanel-DVFj0LfV.js"
, "./assets/AgileAnalyticsDashboard-BPAJlunW.js"
, "./assets/TeamEffectivenessPanel-BNnUcGIm.js"
, "./assets/ValueAgilityPanel-CGd8JZp8.js"
, "./assets/ResourceIntelligencePanel-7QpL2xcK.js"
, "./assets/operationalI18n-CvKgLh2b.js"
, "./assets/OperationalFoundationPanel-BUDGu86a.js"
, "./assets/StrategicPmoPanel-BVb58BEw.js"
, "./assets/ExecutiveCommandPanel-D8T13ATI.js"
, "./assets/BenefitsRealizationPanel-CUcT5V79.js"
, "./assets/VerticalIntegrationPanel-BenYlMEV.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-JLWxZb6-.js"
, "./assets/ExecutiveResourceCommandPanel-BKesLx63.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-CEKsXWek.js"
, "./assets/QualityImprovementPanel-ejP0_Vjw.js"
, "./assets/IndustryTemplatePanel-46mHeRsZ.js"
, "./assets/WorkforceForecastPanel-j5rTwKkT.js"
, "./assets/ResourceGovernancePanel-CnW2J5sa.js"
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
