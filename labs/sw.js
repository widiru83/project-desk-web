const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '0367e45-labs';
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
, "./assets/index-CBxTAlw-.js"
, "./assets/aiComparisonService-BpWEXyae.js"
, "./assets/UserManual-BnRox0FY.js"
, "./assets/DashboardView-XkZseVhP.js"
, "./assets/TaskTableView-BzGARnHo.js"
, "./assets/GanttView-wwxsqR0n.js"
, "./assets/CalendarView-DQPp7b-o.js"
, "./assets/SCurveChart-CTl3agq3.js"
, "./assets/KanbanView-B2nezkJV.js"
, "./assets/LogbookView-mZ2rULXl.js"
, "./assets/TimeTrackingAndKpiView-BchznK1k.js"
, "./assets/CostManagementView-PLuqmvfm.js"
, "./assets/RiskView-BYKiu6OO.js"
, "./assets/BusinessObjectivesView-Dhdf__sS.js"
, "./assets/AssetManagementView-DaryCqFM.js"
, "./assets/ProjectDocumentsView-DQlQO_PY.js"
, "./assets/DataPortabilityView-QCRPJznJ.js"
, "./assets/SettingsView-qtT8GDs1.js"
, "./assets/UserManagementView-DHVtXOoh.js"
, "./assets/PortfolioDashboardView-CjlSxV0d.js"
, "./assets/CollapsibleSection-COb90z-K.js"
, "./assets/ChangeRequestsView-CAVYzw_q.js"
, "./assets/TablePagination-DS8rXoP8.js"
, "./assets/CopilotView-BXFMhdWA.js"
, "./assets/qwenCopilotEngine-C-aXEebg.js"
, "./assets/scurveEngine-CcUOozHm.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-BGYLNCBu.js"
, "./assets/WebReportCenter-Clm03OLb.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-Cj61hqQc.js"
, "./assets/ProductDiscoveryPanel-CNzYiKUm.js"
, "./assets/productDiscoveryStorageService-BvmoXLR8.js"
, "./assets/ProductPlanningPanel-otcoPa-7.js"
, "./assets/productPlanningStorageService-C8bAtC4L.js"
, "./assets/agileAnalyticsEngine-4XlgXoZb.js"
, "./assets/agileTeamStorageService-j1POLIgP.js"
, "./assets/ebmStorageService-CSsSDEy5.js"
, "./assets/portfolioIntelligenceStorageService-I75NCLiI.js"
, "./assets/executiveGovernanceStorageService-BphSxAzI.js"
, "./assets/benefitsRealizationStorageService-BWb2NEU1.js"
, "./assets/productGrowthStorageService-DiTgy6wZ.js"
, "./assets/eriWorkloadEngine-D3clOJ3j.js"
, "./assets/eriSkillsAndForecastEngine-CjnBJOGg.js"
, "./assets/eriGovernanceAndOptEngine-BVuVOJat.js"
, "./assets/eriExecutiveCommandEngine-BA-ki1bH.js"
, "./assets/resourceStorageService-DoSK8buH.js"
, "./assets/operationalStorageService-DBcvB32b.js"
, "./assets/operationalIntelligenceEngine-CA6o-HCs.js"
, "./assets/qualityStorageService-DAFXWb_x.js"
, "./assets/SprintBurnVelocityPanel-mtbOp0Tt.js"
, "./assets/ProductGrowthPanel-loqfjoct.js"
, "./assets/ImportModal-BOfxfyOb.js"
, "./assets/ScrumFoundationPanel-UsXYBnLQ.js"
, "./assets/AgileAnalyticsDashboard-B136LTLx.js"
, "./assets/TeamEffectivenessPanel-CMs5TOl7.js"
, "./assets/ValueAgilityPanel-kK66kGIL.js"
, "./assets/ResourceIntelligencePanel-BalZoDHy.js"
, "./assets/operationalI18n-BX1kj67N.js"
, "./assets/OperationalFoundationPanel-DEgs_eRt.js"
, "./assets/StrategicPmoPanel-Bz0U8SeS.js"
, "./assets/ExecutiveCommandPanel-fNMogEyy.js"
, "./assets/BenefitsRealizationPanel-BnYkW9vT.js"
, "./assets/VerticalIntegrationPanel-B7YQ8yaM.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-CwEUZk29.js"
, "./assets/ExecutiveResourceCommandPanel-B6PTrVKc.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-DBOI3C26.js"
, "./assets/QualityImprovementPanel-DjJe_gMU.js"
, "./assets/IndustryTemplatePanel-C4KAj3i7.js"
, "./assets/WorkforceForecastPanel-C-3lzv5c.js"
, "./assets/ResourceGovernancePanel-BjU2gHRO.js"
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
