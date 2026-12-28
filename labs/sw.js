const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '220720c-labs';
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
, "./assets/index-CD7RT7Nq.js"
, "./assets/aiComparisonService-_7O7C8Z0.js"
, "./assets/UserManual-BBTAkH6g.js"
, "./assets/DashboardView-AoGkbGgr.js"
, "./assets/TaskTableView-5WEc_hLL.js"
, "./assets/GanttView-DhbdffYJ.js"
, "./assets/CalendarView-DQPp7b-o.js"
, "./assets/SCurveChart-eYN77Co4.js"
, "./assets/KanbanView-5cKtUwnk.js"
, "./assets/LogbookView-mZ2rULXl.js"
, "./assets/TimeTrackingAndKpiView-DU7MQtCs.js"
, "./assets/CostManagementView-Dq1t1cCv.js"
, "./assets/RiskView-BYKiu6OO.js"
, "./assets/BusinessObjectivesView-Dhdf__sS.js"
, "./assets/AssetManagementView-DaryCqFM.js"
, "./assets/ProjectDocumentsView-DXVjJREc.js"
, "./assets/DataPortabilityView-CTg3mvVz.js"
, "./assets/SettingsView-DYWY67df.js"
, "./assets/UserManagementView-DHVtXOoh.js"
, "./assets/PortfolioDashboardView-Brx6b7Hh.js"
, "./assets/CollapsibleSection-COb90z-K.js"
, "./assets/ChangeRequestsView-CAVYzw_q.js"
, "./assets/TablePagination-DS8rXoP8.js"
, "./assets/CopilotView-Bj1-oZrf.js"
, "./assets/qwenCopilotEngine-BYJon350.js"
, "./assets/scurveEngine-BsiZCcrI.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-iG8GqwoB.js"
, "./assets/WebReportCenter-d0G26aoX.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-BBon6fjB.js"
, "./assets/ProductDiscoveryPanel-DKOQMenJ.js"
, "./assets/productDiscoveryStorageService-Cg1_0EH-.js"
, "./assets/ProductPlanningPanel-BU1VhujU.js"
, "./assets/productPlanningStorageService-CtESgy7x.js"
, "./assets/agileAnalyticsEngine-BTIBOOtw.js"
, "./assets/agileTeamStorageService-D7gT7Vkw.js"
, "./assets/ebmStorageService-D1q8dwQc.js"
, "./assets/portfolioIntelligenceStorageService-oTgiIOBZ.js"
, "./assets/executiveGovernanceStorageService-KRKl8pHA.js"
, "./assets/benefitsRealizationStorageService-Bg1V4Lic.js"
, "./assets/productGrowthStorageService-Cs9BnMLT.js"
, "./assets/eriWorkloadEngine-JbeICsb3.js"
, "./assets/eriSkillsAndForecastEngine-ttuy2xI-.js"
, "./assets/eriGovernanceAndOptEngine-DJdEwAnN.js"
, "./assets/eriExecutiveCommandEngine-UQ6sjnCa.js"
, "./assets/resourceStorageService-CFIRS9Xb.js"
, "./assets/operationalStorageService-DiDoCoVn.js"
, "./assets/operationalIntelligenceEngine-jZTi9nUS.js"
, "./assets/qualityStorageService-ChWmLJxg.js"
, "./assets/SprintBurnVelocityPanel-B5WHO0_e.js"
, "./assets/ProductGrowthPanel-wq8h08B1.js"
, "./assets/ImportModal-BbQoXjX2.js"
, "./assets/ScrumFoundationPanel-CSgVqKp1.js"
, "./assets/AgileAnalyticsDashboard-Cw-tx-8S.js"
, "./assets/TeamEffectivenessPanel-CWAMehrJ.js"
, "./assets/ValueAgilityPanel-b6t20zoU.js"
, "./assets/ResourceIntelligencePanel-BY6y7DNb.js"
, "./assets/operationalI18n-DxTCvoiX.js"
, "./assets/OperationalFoundationPanel-DUAixvHn.js"
, "./assets/StrategicPmoPanel-CybfTvNY.js"
, "./assets/ExecutiveCommandPanel-CQPQH_yq.js"
, "./assets/BenefitsRealizationPanel-cqdtj2fD.js"
, "./assets/VerticalIntegrationPanel-CfN7gmXa.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-DHLK_kHa.js"
, "./assets/ExecutiveResourceCommandPanel-CTQCOxu0.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-BFBpfA4I.js"
, "./assets/QualityImprovementPanel-BY5ScSnD.js"
, "./assets/IndustryTemplatePanel-D12vLtuS.js"
, "./assets/WorkforceForecastPanel-ZyiuHZau.js"
, "./assets/ResourceGovernancePanel-Byz6aDZW.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-CpKGr4p6.js"
, "./assets/reportWorker-DILLuCq6.js"
, "./assets/resourceOptimizationWorker-DYJ9tb1s.js"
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
