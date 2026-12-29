const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = 'c1c87b7-labs';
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
, "./assets/index-BjNqnsC1.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-BW6uKMD-.js"
, "./assets/index-CLhOt78K.js"
, "./assets/aiComparisonService-BsHYZQUD.js"
, "./assets/UserManual-CEX1Y62G.js"
, "./assets/WbsWhatsAppReportModal-DEftZjzA.js"
, "./assets/DashboardView-7A5W7oBz.js"
, "./assets/TaskTableView-CYN5eEVe.js"
, "./assets/GanttView-DyEM8Oav.js"
, "./assets/CalendarView-U84Ag7BM.js"
, "./assets/SCurveChart-Bb-J8stH.js"
, "./assets/KanbanView-C2GSHbSa.js"
, "./assets/LogbookView-BJuGvunt.js"
, "./assets/TimeTrackingAndKpiView-D2viadlf.js"
, "./assets/CostManagementView-CKAlk0i_.js"
, "./assets/RiskView-DJwYvugE.js"
, "./assets/BusinessObjectivesView-D9BPDRWn.js"
, "./assets/AssetManagementView-Bxnldklp.js"
, "./assets/ProjectDocumentsView-L_BJyJOq.js"
, "./assets/DataPortabilityView-BZk-X43n.js"
, "./assets/SettingsView-DWSvDaxm.js"
, "./assets/UserManagementView-KOqabotR.js"
, "./assets/PortfolioDashboardView-uRhjYwE-.js"
, "./assets/CollapsibleSection-C4I3fF6k.js"
, "./assets/ChangeRequestsView-DHIPBxRh.js"
, "./assets/TablePagination-d6rJLm2_.js"
, "./assets/CopilotView-q2KroyXe.js"
, "./assets/qwenCopilotEngine-CUt-18Nr.js"
, "./assets/scurveEngine-BTgyMb9d.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-DfjTVAxr.js"
, "./assets/WebReportCenter-CsNQB2Sf.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-J1C7Nq9C.js"
, "./assets/ProductDiscoveryPanel-D5qbnm7l.js"
, "./assets/productDiscoveryStorageService-CIt2CLC8.js"
, "./assets/agileAnalyticsEngine-D-JzJACy.js"
, "./assets/agileTeamStorageService-UZ7By_Ia.js"
, "./assets/ebmStorageService-CKEoegiD.js"
, "./assets/portfolioIntelligenceStorageService-Duokway-.js"
, "./assets/executiveGovernanceStorageService-3_-d9weM.js"
, "./assets/benefitsRealizationStorageService-Bc6oD2vX.js"
, "./assets/productPlanningStorageService-BprtCBqR.js"
, "./assets/productGrowthStorageService-DwQHPTd1.js"
, "./assets/eriWorkloadEngine-C_cBhS45.js"
, "./assets/eriSkillsAndForecastEngine-BfjDpeJV.js"
, "./assets/eriGovernanceAndOptEngine-D7C2Cid4.js"
, "./assets/eriExecutiveCommandEngine-D9APxgZN.js"
, "./assets/resourceStorageService-DhtR5rqi.js"
, "./assets/operationalStorageService-CIsf8N2F.js"
, "./assets/operationalIntelligenceEngine-BVAeJa8n.js"
, "./assets/qualityStorageService-CMnUg2XZ.js"
, "./assets/SprintBurnVelocityPanel-BHEF7AWJ.js"
, "./assets/ProductPlanningPanel-CO7c7pCf.js"
, "./assets/ProductGrowthPanel-BwgHY8Fl.js"
, "./assets/ImportModal-WFTIks7t.js"
, "./assets/ScrumFoundationPanel-CiKvQFp1.js"
, "./assets/AgileAnalyticsDashboard-Czfeq5PU.js"
, "./assets/TeamEffectivenessPanel-DDEuF1Mm.js"
, "./assets/ValueAgilityPanel-B4izQYb0.js"
, "./assets/ResourceIntelligencePanel-mVQiU154.js"
, "./assets/operationalI18n-BJBKuotH.js"
, "./assets/OperationalFoundationPanel-DilP0f3K.js"
, "./assets/StrategicPmoPanel-CK0vkfs8.js"
, "./assets/ExecutiveCommandPanel-CltgQsvQ.js"
, "./assets/BenefitsRealizationPanel-ZE1vX5u7.js"
, "./assets/VerticalIntegrationPanel-CDQQtVif.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-BzzPLABT.js"
, "./assets/ExecutiveResourceCommandPanel-DEJaW__2.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-D6a84wFM.js"
, "./assets/QualityImprovementPanel-B6BW1Mg5.js"
, "./assets/IndustryTemplatePanel-BbHwb33s.js"
, "./assets/WorkforceForecastPanel-WiDZdInT.js"
, "./assets/ResourceGovernancePanel-DXw4S8S5.js"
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
