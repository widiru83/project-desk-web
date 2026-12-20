const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '51f2c45-stable-evaluation-onboarding-1';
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
, "./assets/index-7HBJJI1y.js"
, "./assets/aiComparisonService-jUkv2DAS.js"
, "./assets/UserManual-BAjSIwSl.js"
, "./assets/DashboardView-C9xthRDw.js"
, "./assets/TaskTableView-DkXA13p1.js"
, "./assets/GanttView-6Wb4ohng.js"
, "./assets/CalendarView-BuLyiIVs.js"
, "./assets/SCurveChart-BMasikKJ.js"
, "./assets/KanbanView-oMsHkbBY.js"
, "./assets/LogbookView-DE7QLne0.js"
, "./assets/TimeTrackingAndKpiView-CtAxVAuZ.js"
, "./assets/CostManagementView-ScC8YEIG.js"
, "./assets/RiskView-JBwhaBRb.js"
, "./assets/BusinessObjectivesView-CYplP_wq.js"
, "./assets/AssetManagementView-BibmPaip.js"
, "./assets/ProjectDocumentsView-DZofe_2p.js"
, "./assets/DataPortabilityView-Dcvs9tUI.js"
, "./assets/SettingsView-CTCOepQg.js"
, "./assets/UserManagementView-CxBfNZaE.js"
, "./assets/PortfolioDashboardView-KUkY4d15.js"
, "./assets/CollapsibleSection-BbBhgAba.js"
, "./assets/ChangeRequestsView-BrwJTnv6.js"
, "./assets/TablePagination-CXIRFBpR.js"
, "./assets/CopilotView-BXZLdZWR.js"
, "./assets/qwenCopilotEngine-DrPdkbMb.js"
, "./assets/scurveEngine-Cd2fOtH5.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-COy-Wu8-.js"
, "./assets/WebReportCenter-DKfYYDvp.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-BTtj0C1y.js"
, "./assets/ProductDiscoveryPanel-DMVLc0ua.js"
, "./assets/productDiscoveryStorageService-C7iFJ5fO.js"
, "./assets/ProductPlanningPanel-BtuzaeIa.js"
, "./assets/productPlanningStorageService-CZXxpfFs.js"
, "./assets/agileAnalyticsEngine-DH5pypAr.js"
, "./assets/agileTeamStorageService-B2mRY-xS.js"
, "./assets/ebmStorageService-DBHfpkpS.js"
, "./assets/portfolioIntelligenceStorageService-BAJoZ63N.js"
, "./assets/executiveGovernanceStorageService-D9zI2rDG.js"
, "./assets/benefitsRealizationStorageService-CfncqQO9.js"
, "./assets/productGrowthStorageService-BvxvOg0x.js"
, "./assets/eriWorkloadEngine-BKaL2WrC.js"
, "./assets/eriSkillsAndForecastEngine-BcvsZDLF.js"
, "./assets/eriGovernanceAndOptEngine-PYS-bF7I.js"
, "./assets/eriExecutiveCommandEngine-Bya6uHV0.js"
, "./assets/resourceStorageService-B0QUHlVb.js"
, "./assets/operationalStorageService-Cz0NcbJv.js"
, "./assets/operationalIntelligenceEngine-DuIpW6dg.js"
, "./assets/qualityStorageService-LBCydT66.js"
, "./assets/SprintBurnVelocityPanel-CvACHrG5.js"
, "./assets/ProductGrowthPanel-yh2BRAJo.js"
, "./assets/ImportModal-BtaWmT05.js"
, "./assets/ScrumFoundationPanel-Djq4y2n7.js"
, "./assets/AgileAnalyticsDashboard-C1ER8k5z.js"
, "./assets/TeamEffectivenessPanel-CJ7tfVl7.js"
, "./assets/ValueAgilityPanel-CZyo6pZF.js"
, "./assets/ResourceIntelligencePanel-DzHq2ANt.js"
, "./assets/operationalI18n-CG1j1EVC.js"
, "./assets/OperationalFoundationPanel-B6H2xm-G.js"
, "./assets/StrategicPmoPanel-V3VISQRa.js"
, "./assets/ExecutiveCommandPanel-C22YXv8K.js"
, "./assets/BenefitsRealizationPanel-B_PI6GVR.js"
, "./assets/VerticalIntegrationPanel-BPKewktm.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-D_RB-P8T.js"
, "./assets/ExecutiveResourceCommandPanel-CHjAShzJ.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-CRuM3UuT.js"
, "./assets/QualityImprovementPanel-DpsA8XGO.js"
, "./assets/IndustryTemplatePanel-B6QetoWW.js"
, "./assets/WorkforceForecastPanel-Cam1gMnS.js"
, "./assets/ResourceGovernancePanel-CinFdc3p.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-DeDZdNxK.js"
, "./assets/resourceOptimizationWorker-9vQD48pW.js"
, "./assets/importWorker-Cgm8iA3Y.js"
, "./assets/reportWorker-DA02FenE.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS.map(asset => new Request(asset, { cache: 'reload' }))))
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
