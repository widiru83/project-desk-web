const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '68cc9a7-labs';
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
, "./assets/index-Pai7aswj.js"
, "./assets/aiComparisonService-D5oXgyJF.js"
, "./assets/UserManual-Dv6gvs_v.js"
, "./assets/DashboardView-owiCHr-S.js"
, "./assets/TaskTableView-mk6W0ZHr.js"
, "./assets/GanttView-CUQlK-kJ.js"
, "./assets/CalendarView-DQPp7b-o.js"
, "./assets/SCurveChart-BBn3khhm.js"
, "./assets/KanbanView-C1md6kIj.js"
, "./assets/LogbookView-mZ2rULXl.js"
, "./assets/TimeTrackingAndKpiView-CiU9wwXU.js"
, "./assets/CostManagementView-BYjTDFGt.js"
, "./assets/RiskView-BYKiu6OO.js"
, "./assets/BusinessObjectivesView-Dhdf__sS.js"
, "./assets/AssetManagementView-DaryCqFM.js"
, "./assets/ProjectDocumentsView-3_b9gsaU.js"
, "./assets/DataPortabilityView-CjNuaNl_.js"
, "./assets/SettingsView-C_OKACrv.js"
, "./assets/UserManagementView-DHVtXOoh.js"
, "./assets/PortfolioDashboardView-iE6XRpOn.js"
, "./assets/CollapsibleSection-COb90z-K.js"
, "./assets/ChangeRequestsView-CAVYzw_q.js"
, "./assets/TablePagination-DS8rXoP8.js"
, "./assets/CopilotView-Bb9jgmrI.js"
, "./assets/qwenCopilotEngine-DQmvFVYh.js"
, "./assets/scurveEngine-tk6Kp5Q6.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-CKb0if0P.js"
, "./assets/WebReportCenter-BWZeit93.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-Pjft_Vne.js"
, "./assets/ProductDiscoveryPanel-BoIw5DjU.js"
, "./assets/productDiscoveryStorageService-DdBQngWn.js"
, "./assets/ProductPlanningPanel-CmN13rPL.js"
, "./assets/productPlanningStorageService-aulTQLv0.js"
, "./assets/agileAnalyticsEngine-Bw-N8RoR.js"
, "./assets/agileTeamStorageService-CsqZTImv.js"
, "./assets/ebmStorageService-Brys7pUf.js"
, "./assets/portfolioIntelligenceStorageService-DZwkViVW.js"
, "./assets/executiveGovernanceStorageService-4z2azc-H.js"
, "./assets/benefitsRealizationStorageService-DcVAgdgE.js"
, "./assets/productGrowthStorageService-CttQJLV1.js"
, "./assets/eriWorkloadEngine-Ce63OUuE.js"
, "./assets/eriSkillsAndForecastEngine-C0HZFJCn.js"
, "./assets/eriGovernanceAndOptEngine-CeYCRFVe.js"
, "./assets/eriExecutiveCommandEngine-DD0XYgkQ.js"
, "./assets/resourceStorageService-UUnBcRar.js"
, "./assets/operationalStorageService-CaWzqK6B.js"
, "./assets/operationalIntelligenceEngine-B6RfTojL.js"
, "./assets/qualityStorageService-B3-ctNtM.js"
, "./assets/SprintBurnVelocityPanel-CICB5QvS.js"
, "./assets/ProductGrowthPanel-C8-0rOW2.js"
, "./assets/ImportModal-DQAPPVaB.js"
, "./assets/ScrumFoundationPanel-GQyOmQql.js"
, "./assets/AgileAnalyticsDashboard-BYUqECEC.js"
, "./assets/TeamEffectivenessPanel-BoM-nBfu.js"
, "./assets/ValueAgilityPanel-BpS7wJzQ.js"
, "./assets/ResourceIntelligencePanel-BL5KDkZr.js"
, "./assets/operationalI18n-DYDYKQmA.js"
, "./assets/OperationalFoundationPanel-BdyVL_wE.js"
, "./assets/StrategicPmoPanel-CDIiqcJn.js"
, "./assets/ExecutiveCommandPanel-Bvek6Fnd.js"
, "./assets/BenefitsRealizationPanel-BGJd3xiD.js"
, "./assets/VerticalIntegrationPanel-DSbXna52.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-BIGh8otJ.js"
, "./assets/ExecutiveResourceCommandPanel-CSFdJ3D0.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-DN0Wzp8f.js"
, "./assets/QualityImprovementPanel-DBAz4_f5.js"
, "./assets/IndustryTemplatePanel-B2U8eray.js"
, "./assets/WorkforceForecastPanel-DLKFz1kO.js"
, "./assets/ResourceGovernancePanel-CgdkSDqC.js"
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
