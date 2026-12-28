const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '0d452a6-stable';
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
, "./assets/index-Dy8kxzmu.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-B_-gL42a.js"
, "./assets/index-VLwTwlD0.js"
, "./assets/aiComparisonService-DNO-izJ2.js"
, "./assets/UserManual-BiC_TbDj.js"
, "./assets/WbsWhatsAppReportModal-BMxm2D8l.js"
, "./assets/DashboardView-BfPKR5iI.js"
, "./assets/TaskTableView-BTZVPuU1.js"
, "./assets/GanttView-CIZQ9qQs.js"
, "./assets/CalendarView-DQPp7b-o.js"
, "./assets/SCurveChart-B4AtUGVA.js"
, "./assets/KanbanView-B2EHBeDy.js"
, "./assets/LogbookView-mZ2rULXl.js"
, "./assets/TimeTrackingAndKpiView-DOwK3Yn-.js"
, "./assets/CostManagementView-BkEnI1S4.js"
, "./assets/RiskView-BYKiu6OO.js"
, "./assets/BusinessObjectivesView-Dhdf__sS.js"
, "./assets/AssetManagementView-DaryCqFM.js"
, "./assets/ProjectDocumentsView-DxRYHLoh.js"
, "./assets/DataPortabilityView-DwTGYaBg.js"
, "./assets/SettingsView-DYe7tu1b.js"
, "./assets/UserManagementView-DHVtXOoh.js"
, "./assets/PortfolioDashboardView-n00O8SSi.js"
, "./assets/CollapsibleSection-COb90z-K.js"
, "./assets/ChangeRequestsView-CAVYzw_q.js"
, "./assets/TablePagination-DS8rXoP8.js"
, "./assets/CopilotView-BVnx05LJ.js"
, "./assets/qwenCopilotEngine-C1X3tB9i.js"
, "./assets/scurveEngine-DCFUw0oA.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-DvWZ4h33.js"
, "./assets/WebReportCenter-zvblNwwv.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-BYsR0j7m.js"
, "./assets/ProductDiscoveryPanel-J3OGfqR1.js"
, "./assets/productDiscoveryStorageService-DhcxbDgL.js"
, "./assets/agileAnalyticsEngine-DX9YuQzO.js"
, "./assets/agileTeamStorageService-BAAsOlCg.js"
, "./assets/ebmStorageService-BaIbKb70.js"
, "./assets/portfolioIntelligenceStorageService-DpxR9Nyg.js"
, "./assets/executiveGovernanceStorageService-BnhdLeHP.js"
, "./assets/benefitsRealizationStorageService-6QwMX0vA.js"
, "./assets/productPlanningStorageService-LhZlIjH5.js"
, "./assets/productGrowthStorageService-B0HntHNP.js"
, "./assets/eriWorkloadEngine-qpUDw_lY.js"
, "./assets/eriSkillsAndForecastEngine-CyMphoS2.js"
, "./assets/eriGovernanceAndOptEngine-B7AiGcBL.js"
, "./assets/eriExecutiveCommandEngine-vSDHrplP.js"
, "./assets/resourceStorageService-EXi6S6r6.js"
, "./assets/operationalStorageService-yW8JpQCm.js"
, "./assets/operationalIntelligenceEngine-CRRh9A30.js"
, "./assets/qualityStorageService-Dl5I4-em.js"
, "./assets/SprintBurnVelocityPanel-CW0C40bU.js"
, "./assets/ProductPlanningPanel-Dh2Gi4Jc.js"
, "./assets/ProductGrowthPanel-Os45ATqR.js"
, "./assets/ImportModal-BjaBafnc.js"
, "./assets/ScrumFoundationPanel-DZkxE8Nc.js"
, "./assets/AgileAnalyticsDashboard-BweZruCM.js"
, "./assets/TeamEffectivenessPanel-C3S8XUrf.js"
, "./assets/ValueAgilityPanel-BLAwPLra.js"
, "./assets/ResourceIntelligencePanel-Du2ULrm0.js"
, "./assets/operationalI18n-BcoYTdHN.js"
, "./assets/OperationalFoundationPanel-CcgmO_Tg.js"
, "./assets/StrategicPmoPanel-Dp9kD5nL.js"
, "./assets/ExecutiveCommandPanel-q7R7alsE.js"
, "./assets/BenefitsRealizationPanel-BDOUNDV1.js"
, "./assets/VerticalIntegrationPanel-CwUBz91Q.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-CUXkKAvZ.js"
, "./assets/ExecutiveResourceCommandPanel-DrrRR3fL.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-C6s1HUv9.js"
, "./assets/QualityImprovementPanel-dI0rByaD.js"
, "./assets/IndustryTemplatePanel-B1Y95R1a.js"
, "./assets/WorkforceForecastPanel-ZBwtd6Ph.js"
, "./assets/ResourceGovernancePanel-DesR2UuL.js"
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
