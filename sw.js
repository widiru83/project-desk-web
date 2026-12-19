const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '602a074-stable';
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
, "./assets/index-BLRKy5hf.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-C2Qm4z5p.js"
, "./assets/index-C0-4p_9q.js"
, "./assets/aiComparisonService-DlQ9qZ2S.js"
, "./assets/UserManual-CQUy04JB.js"
, "./assets/DashboardView-B1RWBHOg.js"
, "./assets/TaskTableView-pZ5buFJf.js"
, "./assets/GanttView-C7A1XmgC.js"
, "./assets/CalendarView-Bl861FBU.js"
, "./assets/SCurveChart-zY596NQA.js"
, "./assets/KanbanView-Bug5IDQ-.js"
, "./assets/LogbookView-DlT_fj98.js"
, "./assets/TimeTrackingAndKpiView-CTth69VR.js"
, "./assets/CostManagementView-DewC6R3s.js"
, "./assets/RiskView-te-TSNxm.js"
, "./assets/BusinessObjectivesView-CAD5rcis.js"
, "./assets/AssetManagementView-BGbDj2To.js"
, "./assets/ProjectDocumentsView-CFQs3PnV.js"
, "./assets/DataPortabilityView-Bb0-PvN5.js"
, "./assets/SettingsView-DJcmCEri.js"
, "./assets/UserManagementView-_v8kbZrY.js"
, "./assets/PortfolioDashboardView-B3xyQg4a.js"
, "./assets/CollapsibleSection-CeMLg9bZ.js"
, "./assets/ChangeRequestsView-Cjk9-ALO.js"
, "./assets/TablePagination-C8iQ8tXu.js"
, "./assets/CopilotView-CwKmQkle.js"
, "./assets/qwenCopilotEngine-C-TgdM1a.js"
, "./assets/scurveEngine-C9ZC5ceu.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-D5dwzXl3.js"
, "./assets/WebReportCenter-B-QqagR8.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-FWIqsgOp.js"
, "./assets/ProductDiscoveryPanel-CFLfobK8.js"
, "./assets/ProductPlanningPanel-BtYrIj96.js"
, "./assets/SprintBurnVelocityPanel-BYSgwO8S.js"
, "./assets/agileAnalyticsEngine-CZO_YChY.js"
, "./assets/benefitsRealizationStorageService-DANALB0h.js"
, "./assets/ProductGrowthPanel-viPxVss_.js"
, "./assets/ImportModal-DknmiRs_.js"
, "./assets/ScrumFoundationPanel-Dh5fVnJn.js"
, "./assets/agileTeamStorageService-CE4fJ1wI.js"
, "./assets/ebmStorageService-Caur2HwC.js"
, "./assets/AgileAnalyticsDashboard-B2b9YNFp.js"
, "./assets/TeamEffectivenessPanel-DKR8swxx.js"
, "./assets/ValueAgilityPanel-Cu0fYz8l.js"
, "./assets/ResourceIntelligencePanel-CwaLfyOc.js"
, "./assets/resourceStorageService-BnvWMMZi.js"
, "./assets/operationalI18n-qbJq2TNt.js"
, "./assets/OperationalFoundationPanel-CgRatoy7.js"
, "./assets/StrategicPmoPanel-OKRBWkHP.js"
, "./assets/portfolioIntelligenceStorageService-1CfwlKTe.js"
, "./assets/ExecutiveCommandPanel-B8xMBX50.js"
, "./assets/executiveGovernanceStorageService-CWHDu0M-.js"
, "./assets/BenefitsRealizationPanel-BugvUsoE.js"
, "./assets/VerticalIntegrationPanel-BGkCj-la.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-Cvg1tVJO.js"
, "./assets/eriWorkloadEngine-Cx1zwYaP.js"
, "./assets/ExecutiveResourceCommandPanel-BlXr2RvQ.js"
, "./assets/eriSkillsAndForecastEngine-BsQ6xgUW.js"
, "./assets/eriGovernanceAndOptEngine-OOW0rkNl.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-Dcsc_fci.js"
, "./assets/operationalIntelligenceEngine-CmJIM2TN.js"
, "./assets/qualityStorageService-Be6BYzH9.js"
, "./assets/QualityImprovementPanel-xznsCVVo.js"
, "./assets/IndustryTemplatePanel-Bm3aqwlK.js"
, "./assets/WorkforceForecastPanel-60q1nmAH.js"
, "./assets/ResourceGovernancePanel-CHDY88Du.js"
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
