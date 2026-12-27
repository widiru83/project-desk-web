const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '1a66ab4-stable';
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
, "./assets/index-BQjUGdD6.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-BhwTBNc_.js"
, "./assets/index-Do1vO6Ck.js"
, "./assets/aiComparisonService-CBaKBeYq.js"
, "./assets/UserManual-C21JYBb8.js"
, "./assets/DashboardView-C6mf0SYQ.js"
, "./assets/TaskTableView-CaloXSvg.js"
, "./assets/GanttView-CAGwRdFw.js"
, "./assets/CalendarView-BuLyiIVs.js"
, "./assets/SCurveChart-CJRVO_Yy.js"
, "./assets/KanbanView-CPeKB_ol.js"
, "./assets/LogbookView-DE7QLne0.js"
, "./assets/TimeTrackingAndKpiView-C95Jla6F.js"
, "./assets/CostManagementView-B_-uHh5V.js"
, "./assets/RiskView-JBwhaBRb.js"
, "./assets/BusinessObjectivesView-CYplP_wq.js"
, "./assets/AssetManagementView-BibmPaip.js"
, "./assets/ProjectDocumentsView-BdQnUKsM.js"
, "./assets/DataPortabilityView-C0qHd_Eg.js"
, "./assets/SettingsView-CXQPLftw.js"
, "./assets/UserManagementView-CxBfNZaE.js"
, "./assets/PortfolioDashboardView-N2N5xrtl.js"
, "./assets/CollapsibleSection-BbBhgAba.js"
, "./assets/ChangeRequestsView-BrwJTnv6.js"
, "./assets/TablePagination-CXIRFBpR.js"
, "./assets/CopilotView-BaO-mPGK.js"
, "./assets/qwenCopilotEngine-Dx3rKKWj.js"
, "./assets/scurveEngine-70_U9NuK.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-DcS30Y8S.js"
, "./assets/WebReportCenter-Ba0Mhv0y.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-jk3nzU5q.js"
, "./assets/ProductDiscoveryPanel-BWoPKvpL.js"
, "./assets/productDiscoveryStorageService-B2OxnGAv.js"
, "./assets/ProductPlanningPanel-CqyLYMNC.js"
, "./assets/productPlanningStorageService-DjHMn6Ai.js"
, "./assets/agileAnalyticsEngine-DD86e4tk.js"
, "./assets/agileTeamStorageService-ByrRDarG.js"
, "./assets/ebmStorageService-BcxFkpT6.js"
, "./assets/portfolioIntelligenceStorageService-DN8m9pD9.js"
, "./assets/executiveGovernanceStorageService-C7KmelDq.js"
, "./assets/benefitsRealizationStorageService-DDAa-6Im.js"
, "./assets/productGrowthStorageService-51AtLagD.js"
, "./assets/eriWorkloadEngine-sYPWGGT8.js"
, "./assets/eriSkillsAndForecastEngine-B19B3w3A.js"
, "./assets/eriGovernanceAndOptEngine-5AtHhwWJ.js"
, "./assets/eriExecutiveCommandEngine-CdKWZO1W.js"
, "./assets/resourceStorageService-1CVQYgV8.js"
, "./assets/operationalStorageService-CT3arYX_.js"
, "./assets/operationalIntelligenceEngine-BmnTTynP.js"
, "./assets/qualityStorageService-BwEBuLV_.js"
, "./assets/SprintBurnVelocityPanel-BbHYG4zd.js"
, "./assets/ProductGrowthPanel-DJ57ejDi.js"
, "./assets/ImportModal-D6LPTdev.js"
, "./assets/ScrumFoundationPanel--VAmvYco.js"
, "./assets/AgileAnalyticsDashboard-CCvB7-KS.js"
, "./assets/TeamEffectivenessPanel-ByrOiZOR.js"
, "./assets/ValueAgilityPanel-CeEl2HCd.js"
, "./assets/ResourceIntelligencePanel-DZ-lQTbE.js"
, "./assets/operationalI18n-C-Umy-ug.js"
, "./assets/OperationalFoundationPanel-DKNeruR_.js"
, "./assets/StrategicPmoPanel-BoRM-BOC.js"
, "./assets/ExecutiveCommandPanel-BvO7_x0M.js"
, "./assets/BenefitsRealizationPanel-B6VI7JQJ.js"
, "./assets/VerticalIntegrationPanel-BUa_p7Kt.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-hzA_T7xP.js"
, "./assets/ExecutiveResourceCommandPanel-CCAiyGk8.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-Cs3zkU4M.js"
, "./assets/QualityImprovementPanel-B99Ktyb4.js"
, "./assets/IndustryTemplatePanel-Df-ug54B.js"
, "./assets/WorkforceForecastPanel-BN48I182.js"
, "./assets/ResourceGovernancePanel-wQlurBI0.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-DeDZdNxK.js"
, "./assets/resourceOptimizationWorker-9vQD48pW.js"
, "./assets/reportWorker-DA02FenE.js"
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
