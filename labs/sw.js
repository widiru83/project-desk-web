const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '602a074-labs';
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
, "./assets/index-CSJ1FoTL.js"
, "./assets/aiComparisonService-KSjeiH0B.js"
, "./assets/UserManual--Fse-Qtd.js"
, "./assets/DashboardView-DgRSPGuM.js"
, "./assets/TaskTableView--E9OiXkZ.js"
, "./assets/GanttView-C6K5mTrd.js"
, "./assets/CalendarView-BuLyiIVs.js"
, "./assets/SCurveChart-D4ibRzwn.js"
, "./assets/KanbanView-BQvllwGz.js"
, "./assets/LogbookView-DE7QLne0.js"
, "./assets/TimeTrackingAndKpiView-CsSLfYfg.js"
, "./assets/CostManagementView-CIX_9z6w.js"
, "./assets/RiskView-JBwhaBRb.js"
, "./assets/BusinessObjectivesView-CYplP_wq.js"
, "./assets/AssetManagementView-BibmPaip.js"
, "./assets/ProjectDocumentsView-D2PbqlAj.js"
, "./assets/DataPortabilityView-0h1bzGZl.js"
, "./assets/SettingsView-CT9AolTC.js"
, "./assets/UserManagementView-CxBfNZaE.js"
, "./assets/PortfolioDashboardView-BemAETmO.js"
, "./assets/CollapsibleSection-BbBhgAba.js"
, "./assets/ChangeRequestsView-BrwJTnv6.js"
, "./assets/TablePagination-CXIRFBpR.js"
, "./assets/CopilotView-iQb8DDRl.js"
, "./assets/qwenCopilotEngine-Cye06qNA.js"
, "./assets/scurveEngine-yGeeIBl7.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-DmsFhdEM.js"
, "./assets/WebReportCenter-IoZ6dno8.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-DezKf-Yz.js"
, "./assets/ProductDiscoveryPanel-BrQJErYM.js"
, "./assets/productDiscoveryStorageService-CpFy0_mA.js"
, "./assets/ProductPlanningPanel-R0ev6t78.js"
, "./assets/productPlanningStorageService-AfixoKG0.js"
, "./assets/agileAnalyticsEngine-Cc5bI4nP.js"
, "./assets/agileTeamStorageService-IhlLhfah.js"
, "./assets/ebmStorageService-BBPqiZq0.js"
, "./assets/portfolioIntelligenceStorageService-bA_6Fefl.js"
, "./assets/executiveGovernanceStorageService-DAEUcrSC.js"
, "./assets/benefitsRealizationStorageService-DqAFnjZ6.js"
, "./assets/productGrowthStorageService-K45rv08T.js"
, "./assets/eriWorkloadEngine-jntLhYKY.js"
, "./assets/eriSkillsAndForecastEngine-BCI2hNjj.js"
, "./assets/eriGovernanceAndOptEngine-Sm6wvN6s.js"
, "./assets/eriExecutiveCommandEngine-BaaSEr-f.js"
, "./assets/resourceStorageService-DiuhqWFh.js"
, "./assets/operationalStorageService-h0AViLH9.js"
, "./assets/operationalIntelligenceEngine-BJhWYq8Z.js"
, "./assets/qualityStorageService-BAMnVPbg.js"
, "./assets/SprintBurnVelocityPanel-DPcJ9ziB.js"
, "./assets/ProductGrowthPanel-CVIReWtQ.js"
, "./assets/ImportModal-DPjgILIS.js"
, "./assets/ScrumFoundationPanel-BD3rbnZb.js"
, "./assets/AgileAnalyticsDashboard-C8t72m83.js"
, "./assets/TeamEffectivenessPanel-BL1eXPmf.js"
, "./assets/ValueAgilityPanel-DLzDv2Jj.js"
, "./assets/ResourceIntelligencePanel-Br0wvxhy.js"
, "./assets/operationalI18n-D9S25su_.js"
, "./assets/OperationalFoundationPanel-zlRsHivB.js"
, "./assets/StrategicPmoPanel-Cxy2_c2m.js"
, "./assets/ExecutiveCommandPanel-BK3jqvif.js"
, "./assets/BenefitsRealizationPanel-DCKBUsFj.js"
, "./assets/VerticalIntegrationPanel-IAL6B-Wc.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-yGGYpRyA.js"
, "./assets/ExecutiveResourceCommandPanel-C7Ff-jAy.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-CejB_S4f.js"
, "./assets/QualityImprovementPanel-BOXRwNJ7.js"
, "./assets/IndustryTemplatePanel-DnXQOhGP.js"
, "./assets/WorkforceForecastPanel-CkT3q8Pg.js"
, "./assets/ResourceGovernancePanel-5gWygD6F.js"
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
