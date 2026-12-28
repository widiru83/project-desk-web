const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '370a8df-stable';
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
, "./assets/index-CW-Thaz7.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-B_-gL42a.js"
, "./assets/index-BiL6Oy9O.js"
, "./assets/aiComparisonService-BcPrFeNi.js"
, "./assets/UserManual-DlzSUPMz.js"
, "./assets/DashboardView-bvwdbGcx.js"
, "./assets/TaskTableView-B6yEDTm_.js"
, "./assets/GanttView-CEOIb_oP.js"
, "./assets/CalendarView-DQPp7b-o.js"
, "./assets/SCurveChart-LCGY2Wt4.js"
, "./assets/KanbanView-Brv6di-P.js"
, "./assets/LogbookView-mZ2rULXl.js"
, "./assets/TimeTrackingAndKpiView-DUkx9fnR.js"
, "./assets/CostManagementView-B7d2Pa0i.js"
, "./assets/RiskView-BYKiu6OO.js"
, "./assets/BusinessObjectivesView-Dhdf__sS.js"
, "./assets/AssetManagementView-DaryCqFM.js"
, "./assets/ProjectDocumentsView-DE5R1dYv.js"
, "./assets/DataPortabilityView-Cz4nsv6N.js"
, "./assets/SettingsView-_cs44wsx.js"
, "./assets/UserManagementView-DHVtXOoh.js"
, "./assets/PortfolioDashboardView-CUK6xuTN.js"
, "./assets/CollapsibleSection-COb90z-K.js"
, "./assets/ChangeRequestsView-CAVYzw_q.js"
, "./assets/TablePagination-DS8rXoP8.js"
, "./assets/CopilotView-_ViX_h7X.js"
, "./assets/qwenCopilotEngine-P14fcC0h.js"
, "./assets/scurveEngine-V1n5OOdh.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-U3h0aXQb.js"
, "./assets/WebReportCenter-Dpf8KHXe.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-LV2ChvQS.js"
, "./assets/ProductDiscoveryPanel-CXe24CVa.js"
, "./assets/productDiscoveryStorageService-BWI7_KCh.js"
, "./assets/ProductPlanningPanel-DrmxPtVa.js"
, "./assets/productPlanningStorageService-ktIC2JSB.js"
, "./assets/agileAnalyticsEngine-FYMelt7k.js"
, "./assets/agileTeamStorageService-BpjSixRh.js"
, "./assets/ebmStorageService-CShPQNPF.js"
, "./assets/portfolioIntelligenceStorageService-BLJ8X3Ti.js"
, "./assets/executiveGovernanceStorageService-2uTiT61Q.js"
, "./assets/benefitsRealizationStorageService-C5D1l1Rg.js"
, "./assets/productGrowthStorageService-BwrzWz6t.js"
, "./assets/eriWorkloadEngine-D9CX6AbM.js"
, "./assets/eriSkillsAndForecastEngine-BR2dFtgX.js"
, "./assets/eriGovernanceAndOptEngine-BHVycdPv.js"
, "./assets/eriExecutiveCommandEngine-TsJycxpN.js"
, "./assets/resourceStorageService-CrBddo2z.js"
, "./assets/operationalStorageService-CzXqb-3J.js"
, "./assets/operationalIntelligenceEngine-CBDmEYTO.js"
, "./assets/qualityStorageService-Dn0jt_4K.js"
, "./assets/SprintBurnVelocityPanel-D5vJIaSS.js"
, "./assets/ProductGrowthPanel-BE_kczaq.js"
, "./assets/ImportModal-Cv2J1NQN.js"
, "./assets/ScrumFoundationPanel-D399huEC.js"
, "./assets/AgileAnalyticsDashboard-BlHNc9tK.js"
, "./assets/TeamEffectivenessPanel-DFQAEGZH.js"
, "./assets/ValueAgilityPanel-D7gJG1FV.js"
, "./assets/ResourceIntelligencePanel-B3qG49be.js"
, "./assets/operationalI18n-Cyr2mx1z.js"
, "./assets/OperationalFoundationPanel-CAjpylHY.js"
, "./assets/StrategicPmoPanel-dCdpCaUH.js"
, "./assets/ExecutiveCommandPanel-BttBT4Kg.js"
, "./assets/BenefitsRealizationPanel-f0ZzzPIO.js"
, "./assets/VerticalIntegrationPanel-BT9lT7lU.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-Dne8YEqy.js"
, "./assets/ExecutiveResourceCommandPanel-CWi9pyHb.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-DT36uXlM.js"
, "./assets/QualityImprovementPanel-DoMjH8ec.js"
, "./assets/IndustryTemplatePanel-dmpOSB2C.js"
, "./assets/WorkforceForecastPanel-BccYq8bW.js"
, "./assets/ResourceGovernancePanel-C3XkwsMz.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-CpKGr4p6.js"
, "./assets/resourceOptimizationWorker-8G7IMzjT.js"
, "./assets/importWorker-Cgm8iA3Y.js"
, "./assets/reportWorker-CszffRSF.js"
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
