const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '370a8df-labs';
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
, "./assets/index-CW-Thaz7.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-B_-gL42a.js"
, "./assets/index-W3bxPH4a.js"
, "./assets/aiComparisonService-DlDadUNx.js"
, "./assets/UserManual-CEeAYQo7.js"
, "./assets/DashboardView-DDghi29N.js"
, "./assets/TaskTableView-Di-sOVWX.js"
, "./assets/GanttView-g5TarqsQ.js"
, "./assets/CalendarView-DQPp7b-o.js"
, "./assets/SCurveChart-Dn9BOCO7.js"
, "./assets/KanbanView-Br9B756T.js"
, "./assets/LogbookView-mZ2rULXl.js"
, "./assets/TimeTrackingAndKpiView-DrTTclIW.js"
, "./assets/CostManagementView-Ce1KD89z.js"
, "./assets/RiskView-BYKiu6OO.js"
, "./assets/BusinessObjectivesView-Dhdf__sS.js"
, "./assets/AssetManagementView-DaryCqFM.js"
, "./assets/ProjectDocumentsView-acz1l9yZ.js"
, "./assets/DataPortabilityView-DM0hEvUy.js"
, "./assets/SettingsView-BajiMnH5.js"
, "./assets/UserManagementView-DHVtXOoh.js"
, "./assets/PortfolioDashboardView-vMxOuxdP.js"
, "./assets/CollapsibleSection-COb90z-K.js"
, "./assets/ChangeRequestsView-CAVYzw_q.js"
, "./assets/TablePagination-DS8rXoP8.js"
, "./assets/CopilotView-h9Yh_mxX.js"
, "./assets/qwenCopilotEngine-q9h-d2gg.js"
, "./assets/scurveEngine-BZ0WSjLF.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-C_gT8zCg.js"
, "./assets/WebReportCenter-C_r9LrBl.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-CVb0T01R.js"
, "./assets/ProductDiscoveryPanel-DjREjClx.js"
, "./assets/productDiscoveryStorageService-COz27imw.js"
, "./assets/ProductPlanningPanel-gOdtbV_T.js"
, "./assets/productPlanningStorageService-BRh89gdu.js"
, "./assets/agileAnalyticsEngine-ly_CoAkC.js"
, "./assets/agileTeamStorageService-DVl-QBtf.js"
, "./assets/ebmStorageService-3n6_MX7i.js"
, "./assets/portfolioIntelligenceStorageService-DqOoJXA6.js"
, "./assets/executiveGovernanceStorageService-LR8FJMco.js"
, "./assets/benefitsRealizationStorageService-Crb2l-G0.js"
, "./assets/productGrowthStorageService-BHzmcUol.js"
, "./assets/eriWorkloadEngine-DE2ZRSu2.js"
, "./assets/eriSkillsAndForecastEngine-DU4YXNfR.js"
, "./assets/eriGovernanceAndOptEngine-Cl73Xsj3.js"
, "./assets/eriExecutiveCommandEngine-DNQ_dK5K.js"
, "./assets/resourceStorageService-tqLfFP1L.js"
, "./assets/operationalStorageService-B0sVAlmH.js"
, "./assets/operationalIntelligenceEngine-CyAbS4SC.js"
, "./assets/qualityStorageService-BDqccPmT.js"
, "./assets/SprintBurnVelocityPanel-BARF5LyY.js"
, "./assets/ProductGrowthPanel-BAAmDkYg.js"
, "./assets/ImportModal-Cj96kZU2.js"
, "./assets/ScrumFoundationPanel-rfWPNuoj.js"
, "./assets/AgileAnalyticsDashboard-DUqBMM1L.js"
, "./assets/TeamEffectivenessPanel-DWx_lc-N.js"
, "./assets/ValueAgilityPanel-4-2CSprC.js"
, "./assets/ResourceIntelligencePanel-BRGFmMX-.js"
, "./assets/operationalI18n-CTYvdHWO.js"
, "./assets/OperationalFoundationPanel-JjenURl1.js"
, "./assets/StrategicPmoPanel-Bu1FhnSQ.js"
, "./assets/ExecutiveCommandPanel-CFGOwyzd.js"
, "./assets/BenefitsRealizationPanel-COoRKylE.js"
, "./assets/VerticalIntegrationPanel-JLMWqM7W.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-x0Pdp_--.js"
, "./assets/ExecutiveResourceCommandPanel-Cwl-RWnA.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-CIQvSX7y.js"
, "./assets/QualityImprovementPanel-DVzI8Rfy.js"
, "./assets/IndustryTemplatePanel-BMIHC_Zo.js"
, "./assets/WorkforceForecastPanel-CbpEzDME.js"
, "./assets/ResourceGovernancePanel-P_w2GSQA.js"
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
