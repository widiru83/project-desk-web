const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '68cc9a7-stable';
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
, "./assets/index-9Yqm-qJ1.js"
, "./assets/aiComparisonService-BZTFqoyV.js"
, "./assets/UserManual-N2G4tLEs.js"
, "./assets/DashboardView-BqRZrSmv.js"
, "./assets/TaskTableView-CUrTGpaR.js"
, "./assets/GanttView-DCgDt0rF.js"
, "./assets/CalendarView-DQPp7b-o.js"
, "./assets/SCurveChart-BO4WOWtM.js"
, "./assets/KanbanView-DR4sh04F.js"
, "./assets/LogbookView-mZ2rULXl.js"
, "./assets/TimeTrackingAndKpiView-CJE4ttxH.js"
, "./assets/CostManagementView-CD7U68Ig.js"
, "./assets/RiskView-BYKiu6OO.js"
, "./assets/BusinessObjectivesView-Dhdf__sS.js"
, "./assets/AssetManagementView-DaryCqFM.js"
, "./assets/ProjectDocumentsView-DAuNF-6q.js"
, "./assets/DataPortabilityView-Db0jNuzk.js"
, "./assets/SettingsView-ByEb4ZHU.js"
, "./assets/UserManagementView-DHVtXOoh.js"
, "./assets/PortfolioDashboardView-CoAnSHzQ.js"
, "./assets/CollapsibleSection-COb90z-K.js"
, "./assets/ChangeRequestsView-CAVYzw_q.js"
, "./assets/TablePagination-DS8rXoP8.js"
, "./assets/CopilotView-DiQWeAA0.js"
, "./assets/qwenCopilotEngine-u1kGW15J.js"
, "./assets/scurveEngine-C3fGJLa0.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-BoaEc6ds.js"
, "./assets/WebReportCenter-D2BDvVZI.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-s64OSEWa.js"
, "./assets/ProductDiscoveryPanel-DIrhsIZS.js"
, "./assets/productDiscoveryStorageService-BVnG0f0D.js"
, "./assets/ProductPlanningPanel-Be-r_wXf.js"
, "./assets/productPlanningStorageService-ewXpcQDA.js"
, "./assets/agileAnalyticsEngine-DuikGG-f.js"
, "./assets/agileTeamStorageService-bLXVx5I3.js"
, "./assets/ebmStorageService-VTp6rcM_.js"
, "./assets/portfolioIntelligenceStorageService-BvO_Jc7e.js"
, "./assets/executiveGovernanceStorageService-B-7uR-6P.js"
, "./assets/benefitsRealizationStorageService-BnYJ2atA.js"
, "./assets/productGrowthStorageService-C822vJem.js"
, "./assets/eriWorkloadEngine-6luMll3-.js"
, "./assets/eriSkillsAndForecastEngine-VU1QMydd.js"
, "./assets/eriGovernanceAndOptEngine-DJVPCTzQ.js"
, "./assets/eriExecutiveCommandEngine-BdlNXF6x.js"
, "./assets/resourceStorageService-CYb_3GQE.js"
, "./assets/operationalStorageService-C0TINhOl.js"
, "./assets/operationalIntelligenceEngine-BOMy_c2c.js"
, "./assets/qualityStorageService-CnztjA6B.js"
, "./assets/SprintBurnVelocityPanel-BZfVHldt.js"
, "./assets/ProductGrowthPanel-Bzlc77s_.js"
, "./assets/ImportModal-xF9Ne7Lr.js"
, "./assets/ScrumFoundationPanel-DhBoM8z-.js"
, "./assets/AgileAnalyticsDashboard-De-DSUuj.js"
, "./assets/TeamEffectivenessPanel-BSPMpZdv.js"
, "./assets/ValueAgilityPanel-Bq4TCLV4.js"
, "./assets/ResourceIntelligencePanel-BGjd-47g.js"
, "./assets/operationalI18n-DuF3So_L.js"
, "./assets/OperationalFoundationPanel-COagWurP.js"
, "./assets/StrategicPmoPanel-BVrH6Oj0.js"
, "./assets/ExecutiveCommandPanel-DmO0pCBF.js"
, "./assets/BenefitsRealizationPanel-CTbOU-Ma.js"
, "./assets/VerticalIntegrationPanel-CTpYiNmR.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-CInPQaFh.js"
, "./assets/ExecutiveResourceCommandPanel-CdHtwZhd.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-CsIyG1ig.js"
, "./assets/QualityImprovementPanel-BYrUNCT6.js"
, "./assets/IndustryTemplatePanel-C61i3JvV.js"
, "./assets/WorkforceForecastPanel-BJVoWjFJ.js"
, "./assets/ResourceGovernancePanel-B-s64-2v.js"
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
