const CACHE_PREFIX = 'project-desk:' + self.registration.scope;
const BUILD_ID = '63bd560-stable-v11';
const CACHE_NAME = CACHE_PREFIX + ':' + BUILD_ID;
const AI_RUNTIME_CACHE = CACHE_PREFIX + ':ai-runtime-v1';

const CORE_ASSETS = [
  './',
  './splash-init.js',
  './android-runtime.js?v=20270102v11',
  './manifest.webmanifest',
  './favicon.png',
  './apple-touch-icon.png',
  './pwa-192x192.png',
  './pwa-512x512.png',
  './pwa-512x512-maskable.png'
  , "./assets/project-desk-icon-Dh_qYnAx.png"
, "./assets/index-BbuczKRM.css"
, "./assets/react-vendor-Dw1SOEuV.js"
, "./assets/lucide-vendor-BW6uKMD-.js"
, "./assets/index-Bz2_W6zs.js"
, "./assets/aiComparisonService-CvugJ51m.js"
, "./assets/UserManual-C0cCGsKJ.js"
, "./assets/WbsWhatsAppReportModal-C-asStmi.js"
, "./assets/DashboardView-DdfbrhJg.js"
, "./assets/TaskTableView-DCexH0sE.js"
, "./assets/GanttView-BDYEgInn.js"
, "./assets/CalendarView-U84Ag7BM.js"
, "./assets/SCurveChart-BU5bETmA.js"
, "./assets/KanbanView-2bk0Y0PD.js"
, "./assets/LogbookView-BJuGvunt.js"
, "./assets/TimeTrackingAndKpiView-C7gp40ea.js"
, "./assets/CostManagementView-DFSCZH_L.js"
, "./assets/RiskView-DJwYvugE.js"
, "./assets/BusinessObjectivesView-D9BPDRWn.js"
, "./assets/AssetManagementView-Bxnldklp.js"
, "./assets/ProjectDocumentsView-B7KRnc3q.js"
, "./assets/DataPortabilityView-y2QYPu9-.js"
, "./assets/SettingsView-BqOL6Y3y.js"
, "./assets/UserManagementView-KOqabotR.js"
, "./assets/PortfolioDashboardView-CIDaKege.js"
, "./assets/CollapsibleSection-C4I3fF6k.js"
, "./assets/ChangeRequestsView-DHIPBxRh.js"
, "./assets/TablePagination-d6rJLm2_.js"
, "./assets/CopilotView-COfuQ_Dp.js"
, "./assets/qwenCopilotEngine-8iLaATQM.js"
, "./assets/scurveEngine-DN4VOtee.js"
, "./assets/riskEngine-DKtXkdS6.js"
, "./assets/StakeholdersView-CZ_lzMaZ.js"
, "./assets/WebReportCenter-JD67EIOr.js"
, "./assets/csvService-DyAme8b3.js"
, "./assets/ProductStrategyPanel-BWWFlqqC.js"
, "./assets/ProductDiscoveryPanel-DRvNmObj.js"
, "./assets/productDiscoveryStorageService-CejFbjoA.js"
, "./assets/agileAnalyticsEngine-KinugYAD.js"
, "./assets/agileTeamStorageService-Ba9mRKnu.js"
, "./assets/ebmStorageService-BQqfu5vD.js"
, "./assets/portfolioIntelligenceStorageService--tG4H0CM.js"
, "./assets/executiveGovernanceStorageService-BgIgqwx9.js"
, "./assets/benefitsRealizationStorageService-CjgGilXT.js"
, "./assets/productPlanningStorageService-Bj82Zrif.js"
, "./assets/productGrowthStorageService-B-mWuooA.js"
, "./assets/eriWorkloadEngine-Do89XbWV.js"
, "./assets/eriSkillsAndForecastEngine-8hdhOhef.js"
, "./assets/eriGovernanceAndOptEngine-aHIyeXgP.js"
, "./assets/eriExecutiveCommandEngine-FsXVXSLb.js"
, "./assets/resourceStorageService-D-pF-t4z.js"
, "./assets/operationalStorageService-DHxNte7s.js"
, "./assets/operationalIntelligenceEngine-BRvn1kaL.js"
, "./assets/qualityStorageService-DQWuCN1X.js"
, "./assets/SprintBurnVelocityPanel-DyZyc7b2.js"
, "./assets/ProductPlanningPanel-gaof60Hn.js"
, "./assets/ProductGrowthPanel-QG2mDBPd.js"
, "./assets/ImportModal--0reObLh.js"
, "./assets/ScrumFoundationPanel-CTKB8SFn.js"
, "./assets/AgileAnalyticsDashboard-DkRTxMr0.js"
, "./assets/TeamEffectivenessPanel-DAMQt8LA.js"
, "./assets/ValueAgilityPanel-B3vaIogW.js"
, "./assets/ResourceIntelligencePanel-BBxYbBVf.js"
, "./assets/operationalI18n-B02GFvtb.js"
, "./assets/OperationalFoundationPanel-DYz4d_1p.js"
, "./assets/StrategicPmoPanel-CyR8K2Jb.js"
, "./assets/ExecutiveCommandPanel-BaSDfkyf.js"
, "./assets/BenefitsRealizationPanel-Bmyjbb7q.js"
, "./assets/VerticalIntegrationPanel-VB-CH85Q.js"
, "./assets/imiPracticeData-HMOwzBUn.js"
, "./assets/EriCrossProjectPanel-C1bnyMPG.js"
, "./assets/ExecutiveResourceCommandPanel-DdJZ8pUo.js"
, "./assets/browser-dnUy91TG.js"
, "./assets/OperationalControlTowerPanel-B6hsbQWq.js"
, "./assets/QualityImprovementPanel-D546cO9M.js"
, "./assets/IndustryTemplatePanel-CsqzJMgi.js"
, "./assets/WorkforceForecastPanel-1M9GiwJr.js"
, "./assets/ResourceGovernancePanel-CgAONTlD.js"
, "./assets/projectRecordWorker-Cju1koN4.js"
, "./assets/planningWorker-CpKGr4p6.js"
, "./assets/resourceOptimizationWorker-8G7IMzjT.js"
, "./assets/importWorker-Cgm8iA3Y.js"
, "./assets/reportWorker-CszffRSF.js"
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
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

  // Network-first for navigation; strip redirected flag so Chrome never throws ERR_FAILED on Cloudflare Pages 308s.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && !res.redirected) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./', clone)).catch(() => {});
            return res;
          }
          return new Response(res.body, { status: res.status, statusText: res.statusText, headers: res.headers });
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          const cached = (await cache.match('./')) || (await cache.match('./index.html'));
          if (!cached) return Response.error();
          return cached.redirected
            ? new Response(cached.body, { status: cached.status, statusText: cached.statusText, headers: cached.headers })
            : cached;
        })
    );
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
