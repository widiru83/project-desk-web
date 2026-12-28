const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '39330ce-stable';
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
, "./assets/index-LrD_56ij.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-BhwTBNc_.js"
, "./assets/index-CrrB97OV.js"
, "./assets/aiComparisonService-BhL9mbtJ.js"
, "./assets/UserManual-DMXTLsgX.js"
, "./assets/DashboardView-Dx-ub2hb.js"
, "./assets/TaskTableView-CZh9dbLb.js"
, "./assets/GanttView-BJ_ht016.js"
, "./assets/CalendarView-BuLyiIVs.js"
, "./assets/SCurveChart-D7GpFU9L.js"
, "./assets/KanbanView-DU85EamO.js"
, "./assets/LogbookView-DE7QLne0.js"
, "./assets/TimeTrackingAndKpiView-BoJG9D28.js"
, "./assets/CostManagementView-CBpBkGmi.js"
, "./assets/RiskView-JBwhaBRb.js"
, "./assets/BusinessObjectivesView-CYplP_wq.js"
, "./assets/AssetManagementView-BibmPaip.js"
, "./assets/ProjectDocumentsView-C7H8-wR2.js"
, "./assets/DataPortabilityView-8j_RsTVy.js"
, "./assets/SettingsView-CY9leImZ.js"
, "./assets/UserManagementView-CxBfNZaE.js"
, "./assets/PortfolioDashboardView-DNZ3Zdfm.js"
, "./assets/CollapsibleSection-BbBhgAba.js"
, "./assets/ChangeRequestsView-BrwJTnv6.js"
, "./assets/TablePagination-CXIRFBpR.js"
, "./assets/CopilotView-dUyFunWo.js"
, "./assets/qwenCopilotEngine-BIGnho3e.js"
, "./assets/scurveEngine-D28GDSk3.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-gXitm4s-.js"
, "./assets/WebReportCenter-BEF-LgzB.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-Ke10V1yk.js"
, "./assets/ProductDiscoveryPanel-3WfJ2Hei.js"
, "./assets/productDiscoveryStorageService-CjiBXRXq.js"
, "./assets/ProductPlanningPanel-CWQ9lLYy.js"
, "./assets/productPlanningStorageService-ctB0R6cr.js"
, "./assets/agileAnalyticsEngine-abdGhhLe.js"
, "./assets/agileTeamStorageService-ChMTESDu.js"
, "./assets/ebmStorageService-BMuCwvkp.js"
, "./assets/portfolioIntelligenceStorageService-Bqhnv6RO.js"
, "./assets/executiveGovernanceStorageService-1TPvRDa4.js"
, "./assets/benefitsRealizationStorageService-BTNG_9Dn.js"
, "./assets/productGrowthStorageService-Co7NAbQt.js"
, "./assets/eriWorkloadEngine-BHQ1eF7A.js"
, "./assets/eriSkillsAndForecastEngine-VwecDb0d.js"
, "./assets/eriGovernanceAndOptEngine-DCt8-QA8.js"
, "./assets/eriExecutiveCommandEngine-BO9pIEIV.js"
, "./assets/resourceStorageService-B4Vl3PUm.js"
, "./assets/operationalStorageService-BimEampo.js"
, "./assets/operationalIntelligenceEngine-CITqwM5A.js"
, "./assets/qualityStorageService-DeyCMJV6.js"
, "./assets/SprintBurnVelocityPanel-_L_GnHtI.js"
, "./assets/ProductGrowthPanel-5nFAFCt6.js"
, "./assets/ImportModal-l0OkDEY-.js"
, "./assets/ScrumFoundationPanel-BfDn-eG8.js"
, "./assets/AgileAnalyticsDashboard-88Kx_z-i.js"
, "./assets/TeamEffectivenessPanel-D17eLIbr.js"
, "./assets/ValueAgilityPanel-BIts-Bam.js"
, "./assets/ResourceIntelligencePanel-CeRfbwXt.js"
, "./assets/operationalI18n-B_RgOLXM.js"
, "./assets/OperationalFoundationPanel-DeFw8QOW.js"
, "./assets/StrategicPmoPanel-DbI7-Iun.js"
, "./assets/ExecutiveCommandPanel-mMnDfAKm.js"
, "./assets/BenefitsRealizationPanel-ByBifI0M.js"
, "./assets/VerticalIntegrationPanel-Qs8EFG6d.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-DIrqdWNc.js"
, "./assets/ExecutiveResourceCommandPanel-DzWj8683.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-Cjti3xJ8.js"
, "./assets/QualityImprovementPanel-Dy6gr2VI.js"
, "./assets/IndustryTemplatePanel-CABXLn-9.js"
, "./assets/WorkforceForecastPanel-DssUFp7z.js"
, "./assets/ResourceGovernancePanel-B4Ioa7qD.js"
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
