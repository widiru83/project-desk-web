const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '51f2c45-labs';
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
, "./assets/lucide-vendor-BhwTBNc_.js"
, "./assets/index-BxmYLpSd.js"
, "./assets/aiComparisonService-BMLu-OT2.js"
, "./assets/UserManual-seDJnQmW.js"
, "./assets/DashboardView-BRrVTMnn.js"
, "./assets/TaskTableView-Ci5PBwyO.js"
, "./assets/GanttView-Oe4-vKwJ.js"
, "./assets/CalendarView-BuLyiIVs.js"
, "./assets/SCurveChart-Em36E7K6.js"
, "./assets/KanbanView-fycimT2e.js"
, "./assets/LogbookView-DE7QLne0.js"
, "./assets/TimeTrackingAndKpiView--n2GT6LB.js"
, "./assets/CostManagementView-CJsfTLsR.js"
, "./assets/RiskView-JBwhaBRb.js"
, "./assets/BusinessObjectivesView-CYplP_wq.js"
, "./assets/AssetManagementView-BibmPaip.js"
, "./assets/ProjectDocumentsView-D_4hrdKC.js"
, "./assets/DataPortabilityView-C1UxhyiU.js"
, "./assets/SettingsView-DtSpXGKA.js"
, "./assets/UserManagementView-CxBfNZaE.js"
, "./assets/PortfolioDashboardView-e6kdsRX7.js"
, "./assets/CollapsibleSection-BbBhgAba.js"
, "./assets/ChangeRequestsView-BrwJTnv6.js"
, "./assets/TablePagination-CXIRFBpR.js"
, "./assets/CopilotView-C-frc9Ow.js"
, "./assets/qwenCopilotEngine-gn1VjIHp.js"
, "./assets/scurveEngine-DzOCtOcx.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-C3uv4dsK.js"
, "./assets/WebReportCenter-DMatPnHe.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-ByLPyHOo.js"
, "./assets/ProductDiscoveryPanel-CuoA2KjN.js"
, "./assets/productDiscoveryStorageService-DYD6a_nP.js"
, "./assets/ProductPlanningPanel-DLeC67h3.js"
, "./assets/productPlanningStorageService-BeIRIrrq.js"
, "./assets/agileAnalyticsEngine-CbI2qd-K.js"
, "./assets/agileTeamStorageService-B-65tY04.js"
, "./assets/ebmStorageService-49Osi8Dz.js"
, "./assets/portfolioIntelligenceStorageService-mkCxOZ2b.js"
, "./assets/executiveGovernanceStorageService-D7ttITOi.js"
, "./assets/benefitsRealizationStorageService-Bk3AQsok.js"
, "./assets/productGrowthStorageService-IRwpssWU.js"
, "./assets/eriWorkloadEngine-CKdgArgN.js"
, "./assets/eriSkillsAndForecastEngine-DrDZhCRe.js"
, "./assets/eriGovernanceAndOptEngine-BKMjlTPv.js"
, "./assets/eriExecutiveCommandEngine-Dlm0JUd2.js"
, "./assets/resourceStorageService-DGuTr2jM.js"
, "./assets/operationalStorageService-CQrlUnxg.js"
, "./assets/operationalIntelligenceEngine-DiVzZkjD.js"
, "./assets/qualityStorageService-DfjTseFT.js"
, "./assets/SprintBurnVelocityPanel-Bu19RYEq.js"
, "./assets/ProductGrowthPanel-CQm6tSH-.js"
, "./assets/ImportModal-CR6-hZ2W.js"
, "./assets/ScrumFoundationPanel-Cr_mU1Zw.js"
, "./assets/AgileAnalyticsDashboard-nfZtwHHr.js"
, "./assets/TeamEffectivenessPanel-Dd6sCVXo.js"
, "./assets/ValueAgilityPanel-C7stmWUK.js"
, "./assets/ResourceIntelligencePanel-Hs6ln8aE.js"
, "./assets/operationalI18n-Dnb47ikQ.js"
, "./assets/OperationalFoundationPanel-aC5YGTYv.js"
, "./assets/StrategicPmoPanel-DMqDo9tM.js"
, "./assets/ExecutiveCommandPanel-B_ZO8FZe.js"
, "./assets/BenefitsRealizationPanel-DW7ru6b3.js"
, "./assets/VerticalIntegrationPanel-BTYcqTr7.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-GJEPzW8u.js"
, "./assets/ExecutiveResourceCommandPanel-BXJ8sHQY.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-CAoXxIk1.js"
, "./assets/QualityImprovementPanel-Cv8kF26S.js"
, "./assets/IndustryTemplatePanel-CeX2jpE8.js"
, "./assets/WorkforceForecastPanel-BOq5iHb7.js"
, "./assets/ResourceGovernancePanel-BEJ8n6R-.js"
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
