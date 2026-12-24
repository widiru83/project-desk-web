const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = 'd74435f-labs';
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
, "./assets/index-B4tRHrPl.js"
, "./assets/aiComparisonService-Dsh2W5PR.js"
, "./assets/UserManual-Q3EZZDcc.js"
, "./assets/DashboardView-CClop1JV.js"
, "./assets/TaskTableView-DEQ1SE--.js"
, "./assets/GanttView-BtFHfwoI.js"
, "./assets/CalendarView-BuLyiIVs.js"
, "./assets/SCurveChart-BK1ABeHG.js"
, "./assets/KanbanView-Cx5aGv7s.js"
, "./assets/LogbookView-DE7QLne0.js"
, "./assets/TimeTrackingAndKpiView-CW5rAwY3.js"
, "./assets/CostManagementView-CvN69loV.js"
, "./assets/RiskView-JBwhaBRb.js"
, "./assets/BusinessObjectivesView-CYplP_wq.js"
, "./assets/AssetManagementView-BibmPaip.js"
, "./assets/ProjectDocumentsView-B-e23oPs.js"
, "./assets/DataPortabilityView-CWpmwPNa.js"
, "./assets/SettingsView-D8KEGhNC.js"
, "./assets/UserManagementView-CxBfNZaE.js"
, "./assets/PortfolioDashboardView-DOfy8NdT.js"
, "./assets/CollapsibleSection-BbBhgAba.js"
, "./assets/ChangeRequestsView-BrwJTnv6.js"
, "./assets/TablePagination-CXIRFBpR.js"
, "./assets/CopilotView-BE6qLalW.js"
, "./assets/qwenCopilotEngine-xtp5MDON.js"
, "./assets/scurveEngine-DxmW4vMv.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-_0iPSGZp.js"
, "./assets/WebReportCenter-B4zWRf-I.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-B2m5xl_B.js"
, "./assets/ProductDiscoveryPanel-BItcdnMR.js"
, "./assets/productDiscoveryStorageService-BB_0W6gV.js"
, "./assets/ProductPlanningPanel-DVDhCnMM.js"
, "./assets/productPlanningStorageService-BoYrdk7F.js"
, "./assets/agileAnalyticsEngine-CGDRIzMZ.js"
, "./assets/agileTeamStorageService-HUpIYI9R.js"
, "./assets/ebmStorageService-u9rowxx5.js"
, "./assets/portfolioIntelligenceStorageService-D5jxPvGF.js"
, "./assets/executiveGovernanceStorageService-C9Hn2IkC.js"
, "./assets/benefitsRealizationStorageService-BJFtQiZo.js"
, "./assets/productGrowthStorageService-BKrtUJ0I.js"
, "./assets/eriWorkloadEngine-Ct-gZ1IT.js"
, "./assets/eriSkillsAndForecastEngine-D60T9BNM.js"
, "./assets/eriGovernanceAndOptEngine-BG-BnONw.js"
, "./assets/eriExecutiveCommandEngine-Cib3v4QB.js"
, "./assets/resourceStorageService-CSNq8DJl.js"
, "./assets/operationalStorageService-Bs-vDV2D.js"
, "./assets/operationalIntelligenceEngine-8k-FIqqG.js"
, "./assets/qualityStorageService-Ds5QfT-y.js"
, "./assets/SprintBurnVelocityPanel-DZKRZcuX.js"
, "./assets/ProductGrowthPanel-47l7kY6Q.js"
, "./assets/ImportModal-Cyyx1oCB.js"
, "./assets/ScrumFoundationPanel-DYHvxcip.js"
, "./assets/AgileAnalyticsDashboard-CZ20RMmd.js"
, "./assets/TeamEffectivenessPanel-Cu9WR5tG.js"
, "./assets/ValueAgilityPanel-CqkLPGti.js"
, "./assets/ResourceIntelligencePanel-SLS-8klE.js"
, "./assets/operationalI18n-B9Ho0wRt.js"
, "./assets/OperationalFoundationPanel-D_dErdJb.js"
, "./assets/StrategicPmoPanel-CoN7pKxt.js"
, "./assets/ExecutiveCommandPanel-LT8cmzL3.js"
, "./assets/BenefitsRealizationPanel-CjDYkXXa.js"
, "./assets/VerticalIntegrationPanel-C16snRHO.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-DudarI7P.js"
, "./assets/ExecutiveResourceCommandPanel-BpsBR8No.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-Bm175a4m.js"
, "./assets/QualityImprovementPanel-Ce1nr8pV.js"
, "./assets/IndustryTemplatePanel-B2cnqdRe.js"
, "./assets/WorkforceForecastPanel-B7Fr2yti.js"
, "./assets/ResourceGovernancePanel-Cnvdv5yY.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-DeDZdNxK.js"
, "./assets/resourceOptimizationWorker-BvlCzk6T.js"
, "./assets/importWorker-Cgm8iA3Y.js"
, "./assets/reportWorker-1BqW3a9g.js"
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
