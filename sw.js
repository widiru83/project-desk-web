const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = 'b715615-stable';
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
, "./assets/index-CAZov6RC.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-CLqOHpDC.js"
, "./assets/index-XvjXAwFq.js"
, "./assets/aiComparisonService-C9lcI8wl.js"
, "./assets/UserManual-By2Bxo6t.js"
, "./assets/DashboardView-CZzHzOc9.js"
, "./assets/TaskTableView-1eVErewj.js"
, "./assets/GanttView-B8_g_4XT.js"
, "./assets/CalendarView-aQJg1CML.js"
, "./assets/SCurveChart-c4S8Rgf0.js"
, "./assets/KanbanView-BFujv0M0.js"
, "./assets/LogbookView-XjF7HWGi.js"
, "./assets/TimeTrackingAndKpiView-Dk_N8ARE.js"
, "./assets/CostManagementView-CtixRXwg.js"
, "./assets/RiskView-X41AQx-x.js"
, "./assets/BusinessObjectivesView-D1zuymx3.js"
, "./assets/AssetManagementView-mRbnqrg5.js"
, "./assets/ProjectDocumentsView-Cd_FpCf6.js"
, "./assets/DataPortabilityView-DtJKmIsB.js"
, "./assets/SettingsView-1DS4daLD.js"
, "./assets/UserManagementView-B4daavtd.js"
, "./assets/PortfolioDashboardView-DyyQHSlR.js"
, "./assets/CollapsibleSection-qe2SzhnM.js"
, "./assets/ChangeRequestsView-Dlg5t4Cj.js"
, "./assets/TablePagination-B9NRW-PY.js"
, "./assets/CopilotView-sb3Co-2i.js"
, "./assets/qwenCopilotEngine-Djz1WHBC.js"
, "./assets/scurveEngine-NmT8Mb8f.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-BWLyPyFZ.js"
, "./assets/WebReportCenter-CebTZKRW.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-DJaxkLCk.js"
, "./assets/ProductDiscoveryPanel-DRKGAQIe.js"
, "./assets/productDiscoveryStorageService-KNb6u-vq.js"
, "./assets/ProductPlanningPanel-C8oG0U0P.js"
, "./assets/productPlanningStorageService-Dox0TjiT.js"
, "./assets/agileAnalyticsEngine-BmmTC0V7.js"
, "./assets/agileTeamStorageService-DHhW9jmE.js"
, "./assets/ebmStorageService-6Am83vk3.js"
, "./assets/portfolioIntelligenceStorageService-X0016F0g.js"
, "./assets/executiveGovernanceStorageService-CbMtKNWk.js"
, "./assets/benefitsRealizationStorageService-U-AkeEgN.js"
, "./assets/productGrowthStorageService-CTXNPcwF.js"
, "./assets/eriWorkloadEngine-D6ZES3Al.js"
, "./assets/eriSkillsAndForecastEngine-iQtz-xtm.js"
, "./assets/eriGovernanceAndOptEngine-DbRt_f02.js"
, "./assets/eriExecutiveCommandEngine-C1h2ubts.js"
, "./assets/resourceStorageService-DSjRo7AJ.js"
, "./assets/operationalStorageService-aHS6fMe3.js"
, "./assets/operationalIntelligenceEngine-GPYwUUdP.js"
, "./assets/qualityStorageService-DLhCP3K7.js"
, "./assets/SprintBurnVelocityPanel-DQdCeDwz.js"
, "./assets/ProductGrowthPanel-CkuXoF0B.js"
, "./assets/ImportModal-zR5PBl06.js"
, "./assets/ScrumFoundationPanel-B1O_miG3.js"
, "./assets/AgileAnalyticsDashboard-BDxJn-J4.js"
, "./assets/TeamEffectivenessPanel-Bqj6aCXK.js"
, "./assets/ValueAgilityPanel-CF38E53H.js"
, "./assets/ResourceIntelligencePanel-D81dxDet.js"
, "./assets/operationalI18n-CzwRV1D3.js"
, "./assets/OperationalFoundationPanel-BS5wrTi8.js"
, "./assets/StrategicPmoPanel-D-slD02p.js"
, "./assets/ExecutiveCommandPanel-DoPBgKU8.js"
, "./assets/BenefitsRealizationPanel-CIvtsXhO.js"
, "./assets/VerticalIntegrationPanel-DvyNmq26.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-B8TFtrq-.js"
, "./assets/ExecutiveResourceCommandPanel-1E4XBNxk.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-CxeO3mBX.js"
, "./assets/QualityImprovementPanel-CrEGwsTY.js"
, "./assets/IndustryTemplatePanel-Du9LqPjX.js"
, "./assets/WorkforceForecastPanel-C0kFIXtX.js"
, "./assets/ResourceGovernancePanel-BEdsTL7I.js"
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
