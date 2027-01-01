(() => {
  const GDRIVE_CONFIG_KEY = 'project_desk_gdrive_config_v1';
  const PENDING_OAUTH_KEY = 'pd_gdrive_oauth_pending';
  const EDITION_KEY = 'pd_android_edition_v1';
  const PROJECTS_KEY = 'project_desk_demo_projects';
  const FREE_MAX_PROJECTS = 3;
  const SAMPLE_IDS = new Set(['proj-impl-01', 'proj-ops-01', 'proj-hyb-01']);
  const SAMPLE_CODES = new Set(['ERP-CLOUD', 'IT-OPS-2026', 'PORTAL-HYBRID', 'SAMPLE-DATA']);

  // 1. Detect edition (?edition=free/pro or Android TWA referrer persists in localStorage)
  try {
    const params = new URLSearchParams(window.location.search);
    const ed = params.get('edition');
    if (ed === 'free' || ed === 'pro') {
      localStorage.setItem(EDITION_KEY, ed);
    } else if (document.referrer && document.referrer.includes('com.widirustudio.projectdesk.pro')) {
      localStorage.setItem(EDITION_KEY, 'pro');
    } else if (document.referrer && document.referrer.includes('com.widirustudio.projectdesk')) {
      localStorage.setItem(EDITION_KEY, 'free');
    }
  } catch {}

  const isFreeEdition = () => {
    try {
      return localStorage.getItem(EDITION_KEY) === 'free';
    } catch {
      return false;
    }
  };

  const isProEdition = () => {
    try {
      return localStorage.getItem(EDITION_KEY) === 'pro';
    } catch {
      return false;
    }
  };

  // 1b. In Pro Edition (?edition=pro), remove "Free" labels and GitHub URLs from the UI
  if (isProEdition()) {
    document.title = 'Project Desk Pro — Six Perspectives. One Workspace. | Widiru Studio';
    const sanitizeProDom = () => {
      const root = document.getElementById('root');
      if (!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const v = node.nodeValue;
        if (!v) continue;
        if (v.includes('Always Free') || v.includes('Free workspace for everyday use')) {
          node.nodeValue = v
            .replace(/Always Free Web\s*[·-]\s*Local-First\s*\(Offline-Ready\)/g, 'Pro Edition · Unlimited Projects (Offline-Ready)')
            .replace(/Always Free Web Edition/g, 'Project Desk Pro Edition')
            .replace(/Always Free/g, 'Pro Edition')
            .replace(/Free workspace for everyday use\./g, 'Pro workspace with unlimited active projects.');
        }
      }
      root.querySelectorAll('a[href*="github.com/widiru83"]').forEach((a) => {
        a.setAttribute('href', 'https://project.widirustudio.com/landing.html');
      });
    };
    window.addEventListener('DOMContentLoaded', () => {
      sanitizeProDom();
      const target = document.getElementById('root') || document.body;
      new MutationObserver(sanitizeProDom).observe(target, { childList: true, subtree: true });
    });
  }

  // 2. Google Drive OAuth same-tab redirect callback (Android TWA fallback)
  try {
    if (!window.opener && window.location.hash && window.location.hash.includes('access_token=')) {
      const pending = sessionStorage.getItem(PENDING_OAUTH_KEY) === '1';
      if (pending) {
        sessionStorage.removeItem(PENDING_OAUTH_KEY);
        const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
        const accessToken = hashParams.get('access_token');
        const expiresIn = Number(hashParams.get('expires_in') || 3600);
        if (accessToken) {
          const existing = JSON.parse(localStorage.getItem(GDRIVE_CONFIG_KEY) || '{}');
          const nextCfg = {
            ...existing,
            mode: existing.mode || 'OFF',
            accessToken,
            tokenExpiresAt: Date.now() + expiresIn * 1000,
            lastError: undefined,
          };
          localStorage.setItem(GDRIVE_CONFIG_KEY, JSON.stringify(nextCfg));
          const cleanUrl = window.location.pathname + window.location.search;
          window.history.replaceState(null, '', cleanUrl);
          window.addEventListener('DOMContentLoaded', () => {
            window.dispatchEvent(new CustomEvent('project-desk-gdrive-updated', { detail: nextCfg }));
          });
        }
      }
    }
  } catch {}

  // 3. Wrap window.open for Google OAuth in Android TWA / popup-blocked environments
  const origOpen = window.open.bind(window);
  window.open = function (url, target, features) {
    if (typeof url === 'string' && url.startsWith('https://accounts.google.com/o/oauth2/v2/auth')) {
      const isAndroidTwa =
        /Android/i.test(navigator.userAgent) &&
        (window.matchMedia?.('(display-mode: standalone)').matches || document.referrer.startsWith('android-app://'));
      if (isAndroidTwa) {
        sessionStorage.setItem(PENDING_OAUTH_KEY, '1');
        window.location.href = url;
        return { closed: false, close() {} };
      }
      const win = origOpen(url, target, features);
      if (!win) {
        sessionStorage.setItem(PENDING_OAUTH_KEY, '1');
        window.location.href = url;
        return { closed: false, close() {} };
      }
      return win;
    }
    return origOpen(url, target, features);
  };

  // 4. Transparent Jira Cloud CORS Proxy + Android Ollama guard via window.fetch
  const origFetch = window.fetch.bind(window);
  window.fetch = async function (input, init) {
    const reqUrl = typeof input === 'string' ? input : input?.url || '';

    // Route Jira Cloud REST API calls through same-origin Cloudflare Pages Function (/api/jira/proxy)
    if (/^https:\/\/[a-zA-Z0-9-]+\.atlassian\.net\/rest\/api\//.test(reqUrl)) {
      const headers = new Headers(init?.headers || (typeof input !== 'string' ? input?.headers : undefined) || {});
      const auth = headers.get('Authorization') || '';
      return origFetch('/api/jira/proxy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(auth ? { Authorization: auth } : {}),
        },
        body: JSON.stringify({ targetUrl: reqUrl, authorization: auth }),
      });
    }

    // Graceful message for desktop-only local Ollama on Android devices
    if (/^http:\/\/(127\.0\.0\.1|localhost):11434\//.test(reqUrl) && /Android/i.test(navigator.userAgent)) {
      return new Response(
        JSON.stringify({
          error: 'Local Ollama (127.0.0.1:11434) hanya tersedia di Desktop/PC. Gunakan Built-in PMO Offline di Android.',
        }),
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return origFetch(input, init);
  };

  // 5. Free Edition 3-Project Limit (excluding sample-data) without throwing inside Storage.setItem
  function isSampleProject(p) {
    if (!p || typeof p !== 'object') return false;
    if (SAMPLE_IDS.has(p.id) || SAMPLE_CODES.has(String(p.code || '').toUpperCase())) return true;
    if (p.isSampleData === true || p.sampleData === true) return true;
    const text = `${p.name || ''} ${p.code || ''} ${p.description || ''}`.toLowerCase();
    return text.includes('sample-data');
  }

  function showFreeLimitNotice() {
    const msg =
      'Batas Project Desk Free: maksimal 3 proyek aktif (tidak termasuk proyek sample-data). Hapus proyek lama atau gunakan Project Desk Pro (Rp 35.000) untuk proyek tak terbatas.';
    alert(msg);
  }

  function hookProjectsCreate() {
    const api = window.api;
    if (!api || !api.projects || typeof api.projects.create !== 'function') return false;
    if (api.projects.create.__pdFreeWrapped) return true;
    const origCreate = api.projects.create.bind(api.projects);
    const wrappedCreate = async function (data) {
      if (isFreeEdition() && typeof api.projects.list === 'function') {
        const list = await api.projects.list();
        const nonSample = Array.isArray(list) ? list.filter((p) => !isSampleProject(p)) : [];
        if (nonSample.length >= FREE_MAX_PROJECTS) {
          throw new Error(
            'Batas Project Desk Free: maksimal 3 proyek aktif (tidak termasuk sample-data). Hapus proyek lama atau gunakan Project Desk Pro (Rp 35.000) untuk proyek tak terbatas.'
          );
        }
      }
      return origCreate(data);
    };
    wrappedCreate.__pdFreeWrapped = true;
    api.projects.create = wrappedCreate;
    return true;
  }

  if (isFreeEdition()) {
    window.setInterval(hookProjectsCreate, 500);
  }
})();
