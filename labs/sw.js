const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = 'c9f8df4-labs';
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
, "./assets/index-Bj3X9yM5.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-BhwTBNc_.js"
, "./assets/index-dwQW9oIs.js"
, "./assets/aiComparisonService-4NiiFjOv.js"
, "./assets/UserManual-DPMXvkdJ.js"
, "./assets/DashboardView-C_VGSHaC.js"
, "./assets/TaskTableView-psjuMPdG.js"
, "./assets/GanttView-CzuPJm_p.js"
, "./assets/CalendarView-BuLyiIVs.js"
, "./assets/SCurveChart-D4TP1J2f.js"
, "./assets/KanbanView-eHC_1Cej.js"
, "./assets/LogbookView-DE7QLne0.js"
, "./assets/TimeTrackingAndKpiView-BXB6TyzO.js"
, "./assets/CostManagementView-LTu2t7fW.js"
, "./assets/RiskView-JBwhaBRb.js"
, "./assets/BusinessObjectivesView-CYplP_wq.js"
, "./assets/AssetManagementView-BibmPaip.js"
, "./assets/ProjectDocumentsView-CoOoK8JQ.js"
, "./assets/DataPortabilityView-BalAoHLg.js"
, "./assets/SettingsView-CeTu551m.js"
, "./assets/UserManagementView-CxBfNZaE.js"
, "./assets/PortfolioDashboardView-C-rNSaPL.js"
, "./assets/CollapsibleSection-BbBhgAba.js"
, "./assets/ChangeRequestsView-BrwJTnv6.js"
, "./assets/TablePagination-CXIRFBpR.js"
, "./assets/CopilotView-Bv8G7Gz7.js"
, "./assets/qwenCopilotEngine-CQTyTkOE.js"
, "./assets/scurveEngine-TF-5SFXM.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-BL_jlGb4.js"
, "./assets/WebReportCenter-DM7UZ0dh.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-9B2HhMce.js"
, "./assets/ProductDiscoveryPanel-CbrGPWEY.js"
, "./assets/productDiscoveryStorageService-FKx6iPQm.js"
, "./assets/ProductPlanningPanel-C_cW2kZM.js"
, "./assets/productPlanningStorageService-CIwikSmM.js"
, "./assets/agileAnalyticsEngine-BRDaG7Ol.js"
, "./assets/agileTeamStorageService-CJfwCWiP.js"
, "./assets/ebmStorageService-D3ZBLQeC.js"
, "./assets/portfolioIntelligenceStorageService-CqLPc6sS.js"
, "./assets/executiveGovernanceStorageService-CZdIZN_0.js"
, "./assets/benefitsRealizationStorageService-B2iSsNiW.js"
, "./assets/productGrowthStorageService-C-xojlKG.js"
, "./assets/eriWorkloadEngine-DqhjSMUA.js"
, "./assets/eriSkillsAndForecastEngine-DzA0IgYW.js"
, "./assets/eriGovernanceAndOptEngine-BxdXppFZ.js"
, "./assets/eriExecutiveCommandEngine-BhCdNa0M.js"
, "./assets/resourceStorageService-BpAt6qnY.js"
, "./assets/operationalStorageService-Db1cW1ul.js"
, "./assets/operationalIntelligenceEngine-Bx-Xg6CB.js"
, "./assets/qualityStorageService-C6qFwT7b.js"
, "./assets/SprintBurnVelocityPanel-ChZQO8xL.js"
, "./assets/ProductGrowthPanel-CokVxc_I.js"
, "./assets/ImportModal-Bxp-Mjso.js"
, "./assets/ScrumFoundationPanel-BtyQUGe2.js"
, "./assets/AgileAnalyticsDashboard-BBLZ-tWn.js"
, "./assets/TeamEffectivenessPanel-XgTrBy5g.js"
, "./assets/ValueAgilityPanel-CYFZGFMt.js"
, "./assets/ResourceIntelligencePanel-Cvl9tVXO.js"
, "./assets/operationalI18n-BeVaRjUn.js"
, "./assets/OperationalFoundationPanel-B5GCEQDP.js"
, "./assets/StrategicPmoPanel-BQNovOWs.js"
, "./assets/ExecutiveCommandPanel-7O3cJK-K.js"
, "./assets/BenefitsRealizationPanel-5V7eKEPo.js"
, "./assets/VerticalIntegrationPanel-CVbLt5WA.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-DjDai9av.js"
, "./assets/ExecutiveResourceCommandPanel-CiFkPVB3.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-BV5FbfiI.js"
, "./assets/QualityImprovementPanel-DHEOf5x6.js"
, "./assets/IndustryTemplatePanel-BJTnBbPo.js"
, "./assets/WorkforceForecastPanel-eMyCyw0G.js"
, "./assets/ResourceGovernancePanel-DifPZ1Po.js"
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
