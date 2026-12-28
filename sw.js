const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = 'ead6902-stable';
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
, "./assets/index-DhaLLbEx.js"
, "./assets/aiComparisonService-qzLBAkFq.js"
, "./assets/UserManual-BNGYp_7y.js"
, "./assets/DashboardView-0-buHtGj.js"
, "./assets/TaskTableView-DO7vLP3i.js"
, "./assets/GanttView-C7i5Mqx0.js"
, "./assets/CalendarView-DQPp7b-o.js"
, "./assets/SCurveChart-CSST3CdP.js"
, "./assets/KanbanView-IyQx1qHo.js"
, "./assets/LogbookView-mZ2rULXl.js"
, "./assets/TimeTrackingAndKpiView-CQIvqOJU.js"
, "./assets/CostManagementView-BJ6mEAvV.js"
, "./assets/RiskView-BYKiu6OO.js"
, "./assets/BusinessObjectivesView-Dhdf__sS.js"
, "./assets/AssetManagementView-DaryCqFM.js"
, "./assets/ProjectDocumentsView-B2xVXxAd.js"
, "./assets/DataPortabilityView-D5ni_oc-.js"
, "./assets/SettingsView-Cpo0a0NK.js"
, "./assets/UserManagementView-DHVtXOoh.js"
, "./assets/PortfolioDashboardView-xo6oDdLw.js"
, "./assets/CollapsibleSection-COb90z-K.js"
, "./assets/ChangeRequestsView-CAVYzw_q.js"
, "./assets/TablePagination-DS8rXoP8.js"
, "./assets/CopilotView-RZzMC2ry.js"
, "./assets/qwenCopilotEngine-BirVJ-pq.js"
, "./assets/scurveEngine-B0SkB_yR.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-LyOfIN9h.js"
, "./assets/WebReportCenter-xnsfcP7-.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-CT9yKVh5.js"
, "./assets/ProductDiscoveryPanel-Cj8ay7Hn.js"
, "./assets/productDiscoveryStorageService-DCnRpqun.js"
, "./assets/ProductPlanningPanel-CqdJZ2M0.js"
, "./assets/productPlanningStorageService-COQelPwG.js"
, "./assets/agileAnalyticsEngine-BUcp9mxu.js"
, "./assets/agileTeamStorageService-BJWiDBlg.js"
, "./assets/ebmStorageService-BnYOSJ8d.js"
, "./assets/portfolioIntelligenceStorageService-BrT9CoEz.js"
, "./assets/executiveGovernanceStorageService-suA1sSIW.js"
, "./assets/benefitsRealizationStorageService-C_YGgJ_-.js"
, "./assets/productGrowthStorageService-CXJ9Wspo.js"
, "./assets/eriWorkloadEngine-Cg21xoty.js"
, "./assets/eriSkillsAndForecastEngine-CllCKrry.js"
, "./assets/eriGovernanceAndOptEngine-B79CiTNn.js"
, "./assets/eriExecutiveCommandEngine-C2S-p4Mn.js"
, "./assets/resourceStorageService-Dhj8UIlY.js"
, "./assets/operationalStorageService-BSgYb6fr.js"
, "./assets/operationalIntelligenceEngine-B_EG_OFd.js"
, "./assets/qualityStorageService-yh8-gExo.js"
, "./assets/SprintBurnVelocityPanel-Ck2H9r3m.js"
, "./assets/ProductGrowthPanel-BMcHavTx.js"
, "./assets/ImportModal-BDLhvzlh.js"
, "./assets/ScrumFoundationPanel-CEKTwMft.js"
, "./assets/AgileAnalyticsDashboard-B5sXtUmE.js"
, "./assets/TeamEffectivenessPanel-B55uWUp7.js"
, "./assets/ValueAgilityPanel-CtlZyACK.js"
, "./assets/ResourceIntelligencePanel-QvDhAdZI.js"
, "./assets/operationalI18n-Bpc8CSux.js"
, "./assets/OperationalFoundationPanel-Cd2uw0ZB.js"
, "./assets/StrategicPmoPanel-4MRjkVHX.js"
, "./assets/ExecutiveCommandPanel-BE9DLUVy.js"
, "./assets/BenefitsRealizationPanel-zHdFrutW.js"
, "./assets/VerticalIntegrationPanel-C8TD4diS.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-nPQiOFRA.js"
, "./assets/ExecutiveResourceCommandPanel-DJsfiyh6.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-N0Yde8x5.js"
, "./assets/QualityImprovementPanel-DiTub7JP.js"
, "./assets/IndustryTemplatePanel-D2lYJcIf.js"
, "./assets/WorkforceForecastPanel-R3ZOLNeT.js"
, "./assets/ResourceGovernancePanel-Op0dq08I.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-CpKGr4p6.js"
, "./assets/resourceOptimizationWorker-8G7IMzjT.js"
, "./assets/importWorker-Cgm8iA3Y.js"
, "./assets/reportWorker-CszffRSF.js"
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
