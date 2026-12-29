const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '2e2ad16-stable';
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
, "./assets/index-lDfF6Wzk.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-BW6uKMD-.js"
, "./assets/index-OQ4pESuK.js"
, "./assets/aiComparisonService-k1-X_hAJ.js"
, "./assets/UserManual-Bbbbek4G.js"
, "./assets/WbsWhatsAppReportModal-CgkmbCG-.js"
, "./assets/DashboardView-DzIt_j30.js"
, "./assets/TaskTableView-eutj9525.js"
, "./assets/GanttView-CD5FqWwe.js"
, "./assets/CalendarView-U84Ag7BM.js"
, "./assets/SCurveChart-C88yo_CG.js"
, "./assets/KanbanView-CQKlpWTq.js"
, "./assets/LogbookView-BJuGvunt.js"
, "./assets/TimeTrackingAndKpiView-ZZ22Gfio.js"
, "./assets/CostManagementView-CUR2n75t.js"
, "./assets/RiskView-DJwYvugE.js"
, "./assets/BusinessObjectivesView-D9BPDRWn.js"
, "./assets/AssetManagementView-Bxnldklp.js"
, "./assets/ProjectDocumentsView-CvXPV6H0.js"
, "./assets/DataPortabilityView-D3orFzSO.js"
, "./assets/SettingsView-Bh99vVKD.js"
, "./assets/UserManagementView-KOqabotR.js"
, "./assets/PortfolioDashboardView-BolJCeHk.js"
, "./assets/CollapsibleSection-C4I3fF6k.js"
, "./assets/ChangeRequestsView-DHIPBxRh.js"
, "./assets/TablePagination-d6rJLm2_.js"
, "./assets/CopilotView-CqJGUXEg.js"
, "./assets/qwenCopilotEngine-B45YHYPW.js"
, "./assets/scurveEngine-JB9kJo_g.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-zkMsf7ll.js"
, "./assets/WebReportCenter-CeAH0X2h.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-BMrGMfsW.js"
, "./assets/ProductDiscoveryPanel-DCVEas1-.js"
, "./assets/productDiscoveryStorageService-d8IXeWOl.js"
, "./assets/agileAnalyticsEngine-43pMCEBU.js"
, "./assets/agileTeamStorageService-CWeD_xhk.js"
, "./assets/ebmStorageService-bNdrxxUz.js"
, "./assets/portfolioIntelligenceStorageService-CjjCjEYi.js"
, "./assets/executiveGovernanceStorageService-nUQ_aQPn.js"
, "./assets/benefitsRealizationStorageService-CYeXx5Zv.js"
, "./assets/productPlanningStorageService-CYHxw3yv.js"
, "./assets/productGrowthStorageService-Dfwp_kH9.js"
, "./assets/eriWorkloadEngine-BdEzddMk.js"
, "./assets/eriSkillsAndForecastEngine-B-SHvE-n.js"
, "./assets/eriGovernanceAndOptEngine-Cii_00eF.js"
, "./assets/eriExecutiveCommandEngine-BQgyYPlB.js"
, "./assets/resourceStorageService-QfOpXuRK.js"
, "./assets/operationalStorageService-BcgeuCzq.js"
, "./assets/operationalIntelligenceEngine-BIivs7sW.js"
, "./assets/qualityStorageService-Dpg_chTL.js"
, "./assets/SprintBurnVelocityPanel-D9SndxJl.js"
, "./assets/ProductPlanningPanel-CEMbo2TU.js"
, "./assets/ProductGrowthPanel-BkyL00Vm.js"
, "./assets/ImportModal-C6G3wkV9.js"
, "./assets/ScrumFoundationPanel-Cm_Zq70O.js"
, "./assets/AgileAnalyticsDashboard-CWFP-jvY.js"
, "./assets/TeamEffectivenessPanel-BXQSDAcG.js"
, "./assets/ValueAgilityPanel-P1qF_2N7.js"
, "./assets/ResourceIntelligencePanel-VkzJzviy.js"
, "./assets/operationalI18n-CEVk5Ktf.js"
, "./assets/OperationalFoundationPanel-CwKy7SvA.js"
, "./assets/StrategicPmoPanel-DbDVbXSN.js"
, "./assets/ExecutiveCommandPanel-BDj6PuE2.js"
, "./assets/BenefitsRealizationPanel-kFwtIQQA.js"
, "./assets/VerticalIntegrationPanel-BirLG3MR.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-0_cRJhMV.js"
, "./assets/ExecutiveResourceCommandPanel-D4_6Sm3f.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-BiOGUued.js"
, "./assets/QualityImprovementPanel-ZtbTujbn.js"
, "./assets/IndustryTemplatePanel-Cc7gIYU9.js"
, "./assets/WorkforceForecastPanel-DVECtnL6.js"
, "./assets/ResourceGovernancePanel-BpZmBass.js"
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
