const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '0367e45-stable';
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
, "./assets/index-3VgtTJIY.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-B_-gL42a.js"
, "./assets/index-ByvMd7FY.js"
, "./assets/aiComparisonService-CcmsPx3e.js"
, "./assets/UserManual-BsySnC4Y.js"
, "./assets/DashboardView-DCN_gCjy.js"
, "./assets/TaskTableView-JppLQk1f.js"
, "./assets/GanttView-qwuOt7S4.js"
, "./assets/CalendarView-DQPp7b-o.js"
, "./assets/SCurveChart-BDwwo3G1.js"
, "./assets/KanbanView-DLYemE1U.js"
, "./assets/LogbookView-mZ2rULXl.js"
, "./assets/TimeTrackingAndKpiView-BK53EXiW.js"
, "./assets/CostManagementView-D7rzWTjc.js"
, "./assets/RiskView-BYKiu6OO.js"
, "./assets/BusinessObjectivesView-Dhdf__sS.js"
, "./assets/AssetManagementView-DaryCqFM.js"
, "./assets/ProjectDocumentsView-D1kuDHD4.js"
, "./assets/DataPortabilityView-CxSCRpee.js"
, "./assets/SettingsView-DtUDBQiR.js"
, "./assets/UserManagementView-DHVtXOoh.js"
, "./assets/PortfolioDashboardView-CxmsmP54.js"
, "./assets/CollapsibleSection-COb90z-K.js"
, "./assets/ChangeRequestsView-CAVYzw_q.js"
, "./assets/TablePagination-DS8rXoP8.js"
, "./assets/CopilotView-DOh_fXLT.js"
, "./assets/qwenCopilotEngine-DxFLkk_g.js"
, "./assets/scurveEngine-Ch9GiH-V.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-BkAYhwKV.js"
, "./assets/WebReportCenter-DlHlvR_z.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-dBSn_3CX.js"
, "./assets/ProductDiscoveryPanel-zGYSLwWf.js"
, "./assets/productDiscoveryStorageService-BCesbrJ5.js"
, "./assets/ProductPlanningPanel-Da3r6t64.js"
, "./assets/productPlanningStorageService-Bc0KDttN.js"
, "./assets/agileAnalyticsEngine-DedBxFZo.js"
, "./assets/agileTeamStorageService-_BU7-imF.js"
, "./assets/ebmStorageService-Ce-koV21.js"
, "./assets/portfolioIntelligenceStorageService-DvmmbT9e.js"
, "./assets/executiveGovernanceStorageService-ccOdEYPP.js"
, "./assets/benefitsRealizationStorageService-CGYAJ1D5.js"
, "./assets/productGrowthStorageService-avW3iArP.js"
, "./assets/eriWorkloadEngine-DByasquI.js"
, "./assets/eriSkillsAndForecastEngine-BNvW2cnr.js"
, "./assets/eriGovernanceAndOptEngine-Cz9bOjf1.js"
, "./assets/eriExecutiveCommandEngine-CN-LXWJk.js"
, "./assets/resourceStorageService-xUo6qSfH.js"
, "./assets/operationalStorageService-BHgXQslJ.js"
, "./assets/operationalIntelligenceEngine-C6nsoLis.js"
, "./assets/qualityStorageService-VsmovHBc.js"
, "./assets/SprintBurnVelocityPanel-DmKxYdYj.js"
, "./assets/ProductGrowthPanel-5fH2o60v.js"
, "./assets/ImportModal-qCt4aon4.js"
, "./assets/ScrumFoundationPanel-CD9o4x7f.js"
, "./assets/AgileAnalyticsDashboard-CncyiB-o.js"
, "./assets/TeamEffectivenessPanel-CdPggvaf.js"
, "./assets/ValueAgilityPanel-fUjTHLmH.js"
, "./assets/ResourceIntelligencePanel-BIqeksgL.js"
, "./assets/operationalI18n-D4fQIf-z.js"
, "./assets/OperationalFoundationPanel-GG-IsFlR.js"
, "./assets/StrategicPmoPanel-DNiexdeX.js"
, "./assets/ExecutiveCommandPanel-CYJGhnHN.js"
, "./assets/BenefitsRealizationPanel-D30DbkmA.js"
, "./assets/VerticalIntegrationPanel-sGJXBPBQ.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-BcZE_z1j.js"
, "./assets/ExecutiveResourceCommandPanel-BjRxsbx-.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-Dkkibsvk.js"
, "./assets/QualityImprovementPanel-OBdoGcHo.js"
, "./assets/IndustryTemplatePanel-fifTHy49.js"
, "./assets/WorkforceForecastPanel-cNjv-2Op.js"
, "./assets/ResourceGovernancePanel-p5fyV_LH.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-CpKGr4p6.js"
, "./assets/resourceOptimizationWorker-8G7IMzjT.js"
, "./assets/reportWorker-CszffRSF.js"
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
