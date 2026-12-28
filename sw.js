const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '220720c-stable';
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
, "./assets/index-PfC_xvbL.js"
, "./assets/aiComparisonService-DkDL5L2h.js"
, "./assets/UserManual-dIhRBWGY.js"
, "./assets/DashboardView-BDMMAXPR.js"
, "./assets/TaskTableView-BFZajtRe.js"
, "./assets/GanttView-8tRg62Na.js"
, "./assets/CalendarView-DQPp7b-o.js"
, "./assets/SCurveChart-Bfb4phZC.js"
, "./assets/KanbanView-CLklDxoJ.js"
, "./assets/LogbookView-mZ2rULXl.js"
, "./assets/TimeTrackingAndKpiView-ByKULT-y.js"
, "./assets/CostManagementView-QUXeFOm5.js"
, "./assets/RiskView-BYKiu6OO.js"
, "./assets/BusinessObjectivesView-Dhdf__sS.js"
, "./assets/AssetManagementView-DaryCqFM.js"
, "./assets/ProjectDocumentsView-Dd1WFWqX.js"
, "./assets/DataPortabilityView-DrFQdRdC.js"
, "./assets/SettingsView-CMpguk13.js"
, "./assets/UserManagementView-DHVtXOoh.js"
, "./assets/PortfolioDashboardView-BLE6w_12.js"
, "./assets/CollapsibleSection-COb90z-K.js"
, "./assets/ChangeRequestsView-CAVYzw_q.js"
, "./assets/TablePagination-DS8rXoP8.js"
, "./assets/CopilotView-lBvuUAq4.js"
, "./assets/qwenCopilotEngine-D9C7HL5q.js"
, "./assets/scurveEngine-CNItN7-B.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-CCoPMB1V.js"
, "./assets/WebReportCenter-OPhb-7R_.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-DffyrNZk.js"
, "./assets/ProductDiscoveryPanel--WPLII27.js"
, "./assets/productDiscoveryStorageService-07ve-B29.js"
, "./assets/ProductPlanningPanel-Dqlhl7Vz.js"
, "./assets/productPlanningStorageService-CHfD6Xve.js"
, "./assets/agileAnalyticsEngine-57NgOmTR.js"
, "./assets/agileTeamStorageService-DPICJsG6.js"
, "./assets/ebmStorageService-SHslShOM.js"
, "./assets/portfolioIntelligenceStorageService-Cp8PGZy7.js"
, "./assets/executiveGovernanceStorageService-Cj65yTGv.js"
, "./assets/benefitsRealizationStorageService-B61uazMR.js"
, "./assets/productGrowthStorageService-D5CetHjc.js"
, "./assets/eriWorkloadEngine-DSNEaN5V.js"
, "./assets/eriSkillsAndForecastEngine-N_URiM9f.js"
, "./assets/eriGovernanceAndOptEngine-BqXbL-bu.js"
, "./assets/eriExecutiveCommandEngine-ZzVfKLRV.js"
, "./assets/resourceStorageService-Qi7U-cTs.js"
, "./assets/operationalStorageService-mCTuCSWj.js"
, "./assets/operationalIntelligenceEngine-C7evmRgv.js"
, "./assets/qualityStorageService-DRXIypZp.js"
, "./assets/SprintBurnVelocityPanel-CyD7V5g3.js"
, "./assets/ProductGrowthPanel-DgDTLW2U.js"
, "./assets/ImportModal-CfoqQWWx.js"
, "./assets/ScrumFoundationPanel-BbiTP1cm.js"
, "./assets/AgileAnalyticsDashboard-btzdx_pB.js"
, "./assets/TeamEffectivenessPanel-DvAR2U4A.js"
, "./assets/ValueAgilityPanel-CJzXxRNg.js"
, "./assets/ResourceIntelligencePanel-DXCzsj5N.js"
, "./assets/operationalI18n-tSAC3Z-3.js"
, "./assets/OperationalFoundationPanel-Dp-a0nJb.js"
, "./assets/StrategicPmoPanel-DLe6iQxs.js"
, "./assets/ExecutiveCommandPanel-BC783SdI.js"
, "./assets/BenefitsRealizationPanel-DC7zUF8A.js"
, "./assets/VerticalIntegrationPanel-D5ml7qAI.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-D8rA296e.js"
, "./assets/ExecutiveResourceCommandPanel-uP-XlnqV.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-ACXl6a4s.js"
, "./assets/QualityImprovementPanel-CjKORfH1.js"
, "./assets/IndustryTemplatePanel-DyXpC6lo.js"
, "./assets/WorkforceForecastPanel-BYQnJlY0.js"
, "./assets/ResourceGovernancePanel-CT6u4Hn2.js"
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
