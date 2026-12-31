const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '63bd560-labs';
const CACHE_NAME = CACHE_PREFIX + ':' + BUILD_ID;
const AI_RUNTIME_CACHE = CACHE_PREFIX + ':ai-runtime-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './splash-init.js',
  './manifest.webmanifest',
  './favicon.png',
  './apple-touch-icon.png',
  './pwa-192x192.png',
  './pwa-512x512.png',
  './pwa-512x512-maskable.png'
  , "./assets/project-desk-icon-Dh_qYnAx.png"
, "./assets/index-BbuczKRM.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-BW6uKMD-.js"
, "./assets/index-Cu4cG6K0.js"
, "./assets/aiComparisonService-DJKqAyJZ.js"
, "./assets/UserManual-C-TWSrHS.js"
, "./assets/WbsWhatsAppReportModal-CTISIYuH.js"
, "./assets/DashboardView-OTM7Cbaw.js"
, "./assets/TaskTableView-ByxC8znj.js"
, "./assets/GanttView-9sSciBdm.js"
, "./assets/CalendarView-U84Ag7BM.js"
, "./assets/SCurveChart-CRujJWAR.js"
, "./assets/KanbanView-BIGjhTjM.js"
, "./assets/LogbookView-BJuGvunt.js"
, "./assets/TimeTrackingAndKpiView-f0xfmr0u.js"
, "./assets/CostManagementView-DRL-V_aj.js"
, "./assets/RiskView-DJwYvugE.js"
, "./assets/BusinessObjectivesView-D9BPDRWn.js"
, "./assets/AssetManagementView-Bxnldklp.js"
, "./assets/ProjectDocumentsView-B7tg7cZo.js"
, "./assets/DataPortabilityView-DZQGY8z1.js"
, "./assets/SettingsView-QFQf-CMI.js"
, "./assets/UserManagementView-KOqabotR.js"
, "./assets/PortfolioDashboardView-B--NLnlf.js"
, "./assets/CollapsibleSection-C4I3fF6k.js"
, "./assets/ChangeRequestsView-DHIPBxRh.js"
, "./assets/TablePagination-d6rJLm2_.js"
, "./assets/CopilotView-CWOWqfvh.js"
, "./assets/qwenCopilotEngine-B7S9tqvh.js"
, "./assets/scurveEngine-DzqtB0Pi.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-D7QclpS7.js"
, "./assets/WebReportCenter-BirkNTql.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-B3cgSMcp.js"
, "./assets/ProductDiscoveryPanel-BRaNS_OU.js"
, "./assets/productDiscoveryStorageService-AkaUliJ5.js"
, "./assets/agileAnalyticsEngine-BjXE-Ka0.js"
, "./assets/agileTeamStorageService-C0ZiXIJL.js"
, "./assets/ebmStorageService-3LtHOyT9.js"
, "./assets/portfolioIntelligenceStorageService-BB-m-qDg.js"
, "./assets/executiveGovernanceStorageService-CtROf9m3.js"
, "./assets/benefitsRealizationStorageService-BJI6_HEb.js"
, "./assets/productPlanningStorageService-Bv_7KlGl.js"
, "./assets/productGrowthStorageService-Dl2XaFoL.js"
, "./assets/eriWorkloadEngine-BFSYwkaQ.js"
, "./assets/eriSkillsAndForecastEngine-D2rlQ1ib.js"
, "./assets/eriGovernanceAndOptEngine-BGbnJRPg.js"
, "./assets/eriExecutiveCommandEngine-DE2mNLd4.js"
, "./assets/resourceStorageService-FPG2x7zN.js"
, "./assets/operationalStorageService-DpkhHzg0.js"
, "./assets/operationalIntelligenceEngine-D48RzHEw.js"
, "./assets/qualityStorageService-CzMiVTxh.js"
, "./assets/SprintBurnVelocityPanel-CpwtlBeH.js"
, "./assets/ProductPlanningPanel-BISRZlEi.js"
, "./assets/ProductGrowthPanel-BsCKsBs1.js"
, "./assets/ImportModal-EmFZgmtV.js"
, "./assets/ScrumFoundationPanel-D1FFhDVL.js"
, "./assets/AgileAnalyticsDashboard-ChBRX9MA.js"
, "./assets/TeamEffectivenessPanel-CN-VOZI_.js"
, "./assets/ValueAgilityPanel-C3CwBZW7.js"
, "./assets/ResourceIntelligencePanel-DXxrV564.js"
, "./assets/operationalI18n-POLqQg-1.js"
, "./assets/OperationalFoundationPanel-Bgr5_Yz0.js"
, "./assets/StrategicPmoPanel-BQWwGHD-.js"
, "./assets/ExecutiveCommandPanel-BlPHGqqY.js"
, "./assets/BenefitsRealizationPanel-Do6nnm1Y.js"
, "./assets/VerticalIntegrationPanel-D3fU2_pK.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-bPqrLQkv.js"
, "./assets/ExecutiveResourceCommandPanel-CYm7jMd7.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-ACH1M1CD.js"
, "./assets/QualityImprovementPanel-Dby-TW7y.js"
, "./assets/IndustryTemplatePanel-Yr4l9YHB.js"
, "./assets/WorkforceForecastPanel-CFBRifj1.js"
, "./assets/ResourceGovernancePanel-DnKA8onj.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-CpKGr4p6.js"
, "./assets/resourceOptimizationWorker-DYJ9tb1s.js"
, "./assets/reportWorker-DILLuCq6.js"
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
