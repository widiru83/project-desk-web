const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '2e2ad16-labs';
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
, "./assets/index-C4voNshO.js"
, "./assets/aiComparisonService-BGYfVN38.js"
, "./assets/UserManual-BxqRsV9J.js"
, "./assets/WbsWhatsAppReportModal-BfM_mB5E.js"
, "./assets/DashboardView-CILDIC-h.js"
, "./assets/TaskTableView-CNS8svsc.js"
, "./assets/GanttView-BxAP3b4n.js"
, "./assets/CalendarView-U84Ag7BM.js"
, "./assets/SCurveChart-Rmq3WEPV.js"
, "./assets/KanbanView-Co7oY6g0.js"
, "./assets/LogbookView-BJuGvunt.js"
, "./assets/TimeTrackingAndKpiView-Dze3plCG.js"
, "./assets/CostManagementView-5N8LX5_G.js"
, "./assets/RiskView-DJwYvugE.js"
, "./assets/BusinessObjectivesView-D9BPDRWn.js"
, "./assets/AssetManagementView-Bxnldklp.js"
, "./assets/ProjectDocumentsView-BjRGcSpL.js"
, "./assets/DataPortabilityView-OT5-Cgpo.js"
, "./assets/SettingsView-D8UcPKb5.js"
, "./assets/UserManagementView-KOqabotR.js"
, "./assets/PortfolioDashboardView-BBqgLk22.js"
, "./assets/CollapsibleSection-C4I3fF6k.js"
, "./assets/ChangeRequestsView-DHIPBxRh.js"
, "./assets/TablePagination-d6rJLm2_.js"
, "./assets/CopilotView-CRpo-PSr.js"
, "./assets/qwenCopilotEngine-DCPbnxZx.js"
, "./assets/scurveEngine-B3fJfThT.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-9uJTFk3K.js"
, "./assets/WebReportCenter-B4mtiAEM.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-DUO6aHsi.js"
, "./assets/ProductDiscoveryPanel-BTbsRldj.js"
, "./assets/productDiscoveryStorageService-Bu1cdRsY.js"
, "./assets/agileAnalyticsEngine-Bvn_EuOq.js"
, "./assets/agileTeamStorageService-CMeSugvq.js"
, "./assets/ebmStorageService-DaJCFZWD.js"
, "./assets/portfolioIntelligenceStorageService-svPBWZNt.js"
, "./assets/executiveGovernanceStorageService-_fsE0pd_.js"
, "./assets/benefitsRealizationStorageService-Cv-SS3R2.js"
, "./assets/productPlanningStorageService-DIFHg-xX.js"
, "./assets/productGrowthStorageService-D1p_e9gX.js"
, "./assets/eriWorkloadEngine-D-lW7c5N.js"
, "./assets/eriSkillsAndForecastEngine-nZRMAdtp.js"
, "./assets/eriGovernanceAndOptEngine-C-PK0_-q.js"
, "./assets/eriExecutiveCommandEngine-9gawmR9t.js"
, "./assets/resourceStorageService-BtNUvNLz.js"
, "./assets/operationalStorageService-BTEFev5O.js"
, "./assets/operationalIntelligenceEngine-CUvOoQvK.js"
, "./assets/qualityStorageService-DHQZ1fAJ.js"
, "./assets/SprintBurnVelocityPanel-C-oSoH_8.js"
, "./assets/ProductPlanningPanel-C13ky7_r.js"
, "./assets/ProductGrowthPanel-CvjSn-jZ.js"
, "./assets/ImportModal-DwbpNQlE.js"
, "./assets/ScrumFoundationPanel-Cnuu--IK.js"
, "./assets/AgileAnalyticsDashboard-1nZ4S4rQ.js"
, "./assets/TeamEffectivenessPanel-lKeTiz-c.js"
, "./assets/ValueAgilityPanel-C2hhfmxX.js"
, "./assets/ResourceIntelligencePanel-8xdxEbCw.js"
, "./assets/operationalI18n-CbbnD_an.js"
, "./assets/OperationalFoundationPanel-D_iSW9QW.js"
, "./assets/StrategicPmoPanel-Cf35O7eL.js"
, "./assets/ExecutiveCommandPanel-_U3RabUU.js"
, "./assets/BenefitsRealizationPanel-DArad0GV.js"
, "./assets/VerticalIntegrationPanel-B8_tz7PI.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-BLXE4DmF.js"
, "./assets/ExecutiveResourceCommandPanel-U5lEM4d2.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-CB6gTGKM.js"
, "./assets/QualityImprovementPanel-CgnmVAYv.js"
, "./assets/IndustryTemplatePanel-BqfiL1fM.js"
, "./assets/WorkforceForecastPanel-BKK9hMMo.js"
, "./assets/ResourceGovernancePanel-Ddrs4VIW.js"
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
