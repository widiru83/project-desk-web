const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = 'c1c87b7-stable';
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
, "./assets/index-BjNqnsC1.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-BW6uKMD-.js"
, "./assets/index-BCiYu2Jw.js"
, "./assets/aiComparisonService-20GzE5Q2.js"
, "./assets/UserManual-sGhRguXz.js"
, "./assets/WbsWhatsAppReportModal-Cz2nE3zm.js"
, "./assets/DashboardView-DF9D7y-H.js"
, "./assets/TaskTableView-D9CEdS0J.js"
, "./assets/GanttView-B9eqleHc.js"
, "./assets/CalendarView-U84Ag7BM.js"
, "./assets/SCurveChart-3y0RT136.js"
, "./assets/KanbanView-Dly-1msD.js"
, "./assets/LogbookView-BJuGvunt.js"
, "./assets/TimeTrackingAndKpiView-B6hSTGsm.js"
, "./assets/CostManagementView-DKiDxEsT.js"
, "./assets/RiskView-DJwYvugE.js"
, "./assets/BusinessObjectivesView-D9BPDRWn.js"
, "./assets/AssetManagementView-Bxnldklp.js"
, "./assets/ProjectDocumentsView-DeIguJAl.js"
, "./assets/DataPortabilityView-DUi6x8Ui.js"
, "./assets/SettingsView-DZ20Dq9f.js"
, "./assets/UserManagementView-KOqabotR.js"
, "./assets/PortfolioDashboardView-BLc919-u.js"
, "./assets/CollapsibleSection-C4I3fF6k.js"
, "./assets/ChangeRequestsView-DHIPBxRh.js"
, "./assets/TablePagination-d6rJLm2_.js"
, "./assets/CopilotView-FLe5srtO.js"
, "./assets/qwenCopilotEngine-FVBQKgI4.js"
, "./assets/scurveEngine-CeKPAXa3.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-C3K_QK5g.js"
, "./assets/WebReportCenter-U7Dvuggt.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-PWpB0B0T.js"
, "./assets/ProductDiscoveryPanel-CevuUaHW.js"
, "./assets/productDiscoveryStorageService-BajjzZ24.js"
, "./assets/agileAnalyticsEngine-C354Ni-3.js"
, "./assets/agileTeamStorageService-CaAQ7Jis.js"
, "./assets/ebmStorageService-D0-NBqLi.js"
, "./assets/portfolioIntelligenceStorageService-B9xAecRK.js"
, "./assets/executiveGovernanceStorageService-BEU80F3t.js"
, "./assets/benefitsRealizationStorageService-Bvedc8wY.js"
, "./assets/productPlanningStorageService-q5mZRTEo.js"
, "./assets/productGrowthStorageService-3AdT5dNQ.js"
, "./assets/eriWorkloadEngine-oKouelcI.js"
, "./assets/eriSkillsAndForecastEngine-DtZocnjp.js"
, "./assets/eriGovernanceAndOptEngine-BLewXg1r.js"
, "./assets/eriExecutiveCommandEngine-BG-i1vig.js"
, "./assets/resourceStorageService-DIshRTzN.js"
, "./assets/operationalStorageService-DtO_Ot-J.js"
, "./assets/operationalIntelligenceEngine-Zg-61taF.js"
, "./assets/qualityStorageService-bPDf7OUW.js"
, "./assets/SprintBurnVelocityPanel-DgXevUlf.js"
, "./assets/ProductPlanningPanel-CDd6a4DZ.js"
, "./assets/ProductGrowthPanel-B-9PMIbT.js"
, "./assets/ImportModal-TpL2bVsg.js"
, "./assets/ScrumFoundationPanel-DhyEhPlp.js"
, "./assets/AgileAnalyticsDashboard-DJRtZpLF.js"
, "./assets/TeamEffectivenessPanel-DgrT5gUg.js"
, "./assets/ValueAgilityPanel-D6gf2e68.js"
, "./assets/ResourceIntelligencePanel-DJmjYYGD.js"
, "./assets/operationalI18n-DK1akgqx.js"
, "./assets/OperationalFoundationPanel-BsD_YAaN.js"
, "./assets/StrategicPmoPanel-CuKDuF4g.js"
, "./assets/ExecutiveCommandPanel-00ihaDrz.js"
, "./assets/BenefitsRealizationPanel-vnrhRAKD.js"
, "./assets/VerticalIntegrationPanel-gIlL70UB.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-BZDhd5FG.js"
, "./assets/ExecutiveResourceCommandPanel-D7rUYWvY.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-CwMPMoC8.js"
, "./assets/QualityImprovementPanel-DGx193o-.js"
, "./assets/IndustryTemplatePanel-C_ldSNNU.js"
, "./assets/WorkforceForecastPanel-jHzSjwge.js"
, "./assets/ResourceGovernancePanel-DZxkDuJI.js"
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
