(() => {
  const GDRIVE_CONFIG_KEY = 'project_desk_gdrive_config_v1';
  const PENDING_OAUTH_KEY = 'pd_gdrive_oauth_pending';
  const EDITION_KEY = 'pd_android_edition_v1';
  const PRO_LICENSE_KEY = 'pd_pro_license_v1';
  const PRO_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.widirustudio.projectdesk.pro';
  const PRO_CHECKOUT_URL = 'https://widirustudio.myscalev.com/checkout-project-desk-pro';
  const FREE_MAX_PROJECTS = 3;
  const SAMPLE_IDS = new Set(['proj-impl-01', 'proj-ops-01', 'proj-hyb-01']);
  const SAMPLE_CODES = new Set(['ERP-CLOUD', 'IT-OPS-2026', 'PORTAL-HYBRID', 'SAMPLE-DATA']);
  const PRO_PUBLIC_JWK = {
    kty: 'EC',
    x: 'Q44CMlSrqW-7z-ZJcBmMgBX4jHs-3mfa924MfMRLioM',
    y: 'JSRdl3AaMX0pk9yWtETMMzbhqUCjm_cCv9b3N-EZuDY',
    crv: 'P-256',
  };

  let verifiedLicenseCache = null;

  // 1. Detect edition:
  //    - ?edition=pro is ONLY accepted inside Android TWA standalone / Play Store Pro referrer (never in regular browser tabs)
  //    - Regular Web users unlock Pro exclusively via ECDSA-signed License Key (PDPRO-1...)
  try {
    const params = new URLSearchParams(window.location.search);
    const ed = params.get('edition');
    const isAndroid = /Android/i.test(navigator.userAgent);
    const isStandalone = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
    const isProApkRef = Boolean(document.referrer && document.referrer.startsWith('android-app://com.widirustudio.projectdesk.pro'));
    const isFreeApkRef = Boolean(document.referrer && document.referrer.startsWith('android-app://com.widirustudio.projectdesk') && !isProApkRef);

    if (isProApkRef || (ed === 'pro' && isAndroid && isStandalone)) {
      localStorage.setItem(EDITION_KEY, 'pro');
    } else if (isFreeApkRef || ed === 'free') {
      localStorage.setItem(EDITION_KEY, 'free');
    } else if (ed === 'pro') {
      // Clear any spoofed ?edition=pro from non-TWA browser tabs
      if (localStorage.getItem(EDITION_KEY) === 'pro') {
        localStorage.removeItem(EDITION_KEY);
      }
    }

    if (ed) {
      params.delete('edition');
      const qs = params.toString();
      window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
    }
  } catch {}

  function b64UrlToUint8(b64u) {
    const b64 = b64u.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64u.length + 3) % 4);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  async function verifyProLicenseToken(token) {
    if (!token || typeof token !== 'string') return null;
    const clean = token.trim();
    const parts = clean.split('.');
    if (parts.length !== 3 || parts[0] !== 'PDPRO-1') return null;
    try {
      const key = await crypto.subtle.importKey(
        'jwk',
        PRO_PUBLIC_JWK,
        { name: 'ECDSA', namedCurve: 'P-256' },
        false,
        ['verify']
      );
      const data = new TextEncoder().encode(parts[1]);
      const sig = b64UrlToUint8(parts[2]);
      const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, sig, data);
      if (!ok) return null;
      const payload = JSON.parse(new TextDecoder().decode(b64UrlToUint8(parts[1])));
      if (payload && payload.ed === 'pro') return payload;
      return null;
    } catch {
      return null;
    }
  }

  const isProByApkOrParam = () => {
    try {
      return localStorage.getItem(EDITION_KEY) === 'pro';
    } catch {
      return false;
    }
  };

  async function isProUnlocked() {
    if (isProByApkOrParam()) return true;
    if (verifiedLicenseCache) return true;
    try {
      const saved = localStorage.getItem(PRO_LICENSE_KEY);
      if (!saved) return false;
      const parsed = await verifyProLicenseToken(saved);
      if (parsed) {
        verifiedLicenseCache = parsed;
        return true;
      }
    } catch {}
    return false;
  }

  // Pre-verify stored license on startup
  isProUnlocked().then((pro) => {
    if (pro) applyProDomIfNeeded();
  });

  // 1b. In Pro Edition (?edition=pro or activated License Key), remove "Free" labels and GitHub URLs from the UI
  function applyProDomIfNeeded() {
    if (window.__pdProDomApplied) return;
    window.__pdProDomApplied = true;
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
    const startObserver = () => {
      sanitizeProDom();
      const target = document.getElementById('root') || document.body;
      new MutationObserver(sanitizeProDom).observe(target, { childList: true, subtree: true });
    };
    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', startObserver);
    } else {
      startObserver();
    }
  }

  if (isProByApkOrParam()) {
    applyProDomIfNeeded();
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

  // 5. Free Edition 3-Project Limit (excluding sample-data) + Pro License Key Activation Modal
  function isSampleProject(p) {
    if (!p || typeof p !== 'object') return false;
    if (SAMPLE_IDS.has(p.id) || SAMPLE_CODES.has(String(p.code || '').toUpperCase())) return true;
    if (p.isSampleData === true || p.sampleData === true) return true;
    const text = `${p.name || ''} ${p.code || ''} ${p.description || ''}`.toLowerCase();
    return text.includes('sample-data');
  }

  function openProUpgradeModal() {
    if (document.getElementById('pd-pro-upgrade-modal')) return;
    const isAndroidTwa =
      /Android/i.test(navigator.userAgent) &&
      (window.matchMedia?.('(display-mode: standalone)').matches || document.referrer.startsWith('android-app://'));
    const overlay = document.createElement('div');
    overlay.id = 'pd-pro-upgrade-modal';
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,0.82);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,sans-serif;';

    const actionsHtml = isAndroidTwa
      ? '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:8px;">' +
        '<a href="' + PRO_PLAY_URL + '" target="_blank" rel="noopener noreferrer" style="flex:1;text-align:center;background:#059669;color:#fff;text-decoration:none;font-weight:700;font-size:13px;padding:11px 14px;border-radius:10px;">Dapatkan Project Desk Pro di Google Play (Rp 35K)</a>' +
        '</div>'
      : '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px;">' +
        '<a href="' + PRO_PLAY_URL + '" target="_blank" rel="noopener noreferrer" style="flex:1;text-align:center;background:#059669;color:#fff;text-decoration:none;font-weight:700;font-size:13px;padding:10px 14px;border-radius:10px;">Google Play Pro (Rp 35K)</a>' +
        '<a href="' + PRO_CHECKOUT_URL + '" target="_blank" rel="noopener noreferrer" style="flex:1;text-align:center;background:#2563eb;color:#fff;text-decoration:none;font-weight:700;font-size:13px;padding:10px 14px;border-radius:10px;">Beli License Key (QRIS / VA)</a>' +
        '</div>' +
        '<div style="border-top:1px solid #1e293b;padding-top:16px;">' +
        '<label style="display:block;font-size:12px;font-weight:600;color:#cbd5e1;margin-bottom:6px;">Sudah punya License Key Pro?</label>' +
        '<div style="display:flex;gap:8px;">' +
        '<input id="pd-pro-key-input" type="text" placeholder="PDPRO-1...." style="flex:1;background:#020617;border:1px solid #334155;border-radius:8px;padding:9px 12px;color:#f8fafc;font-size:12px;font-family:monospace;" />' +
        '<button id="pd-pro-activate-btn" type="button" style="background:#059669;color:#fff;border:none;border-radius:8px;padding:9px 14px;font-size:12px;font-weight:700;cursor:pointer;">Aktivasi</button>' +
        '</div>' +
        '<div id="pd-pro-key-msg" style="margin-top:8px;font-size:12px;"></div>' +
        '</div>';

    overlay.innerHTML =
      '<div style="width:100%;max-width:480px;background:#0f172a;border:1px solid #334155;border-radius:16px;padding:24px;color:#f8fafc;box-shadow:0 24px 64px rgba(0,0,0,0.6);">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
      '<span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#38bdf8;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.35);padding:4px 10px;border-radius:999px;">Project Desk Pro · Rp 35.000</span>' +
      '<button id="pd-pro-close" type="button" style="background:none;border:none;color:#94a3b8;font-size:20px;cursor:pointer;line-height:1;">&times;</button>' +
      '</div>' +
      '<h3 style="margin:0 0 8px;font-size:19px;font-weight:800;">Batas Edisi Free Tercapai (Maks. 3 Proyek)</h3>' +
      '<p style="margin:0 0 16px;font-size:13px;line-height:1.55;color:#cbd5e1;">Edisi Free mendukung maksimal <strong>3 proyek aktif</strong> (tidak termasuk proyek <code>sample-data</code>) dengan seluruh menu &amp; fitur terbuka. Untuk membuat proyek tak terbatas, hapus proyek lama atau gunakan <strong>Project Desk Pro (Rp 35.000 sekali bayar)</strong>.</p>' +
      actionsHtml +
      '</div>';

    document.body.appendChild(overlay);
    overlay.querySelector('#pd-pro-close').addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });

    const btn = overlay.querySelector('#pd-pro-activate-btn');
    const input = overlay.querySelector('#pd-pro-key-input');
    const msgEl = overlay.querySelector('#pd-pro-key-msg');
    if (!btn || !input || !msgEl) return;

    btn.addEventListener('click', async () => {
      const val = input.value.trim();
      msgEl.style.color = '#94a3b8';
      msgEl.textContent = 'Memverifikasi lisensi...';
      const payload = await verifyProLicenseToken(val);
      if (!payload) {
        msgEl.style.color = '#f87171';
        msgEl.textContent = 'License Key tidak valid. Pastikan Anda menyalin seluruh kode PDPRO-1... dengan benar.';
        return;
      }
      localStorage.setItem(PRO_LICENSE_KEY, val);
      verifiedLicenseCache = payload;
      applyProDomIfNeeded();
      msgEl.style.color = '#34d399';
      msgEl.textContent = 'Berhasil! Project Desk Pro aktif (Unlimited Projects). Silakan klik Create Project kembali.';
      updateEditionBadge(true);
      setTimeout(() => overlay.remove(), 1400);
    });
  }

  function updateEditionBadge(isPro) {
    const existing = document.getElementById('pd-edition-pill');
    if (isPro) {
      if (existing) {
        existing.textContent = 'Pro Unlocked ✓';
        existing.style.background = 'rgba(5,150,105,0.9)';
        existing.style.borderColor = '#34d399';
        existing.style.cursor = 'default';
      }
      return;
    }
    if (existing) return;
    const isAndroidTwa =
      /Android/i.test(navigator.userAgent) &&
      (window.matchMedia?.('(display-mode: standalone)').matches || document.referrer.startsWith('android-app://'));
    if (isAndroidTwa) return;

    const btn = document.createElement('button');
    btn.id = 'pd-edition-pill';
    btn.type = 'button';
    btn.textContent = 'Free (Max 3 Projects) · Aktivasi Pro';
    btn.style.cssText =
      'position:fixed;right:14px;bottom:14px;z-index:9990;background:rgba(15,23,42,0.92);color:#38bdf8;border:1px solid rgba(56,189,248,0.45);border-radius:999px;padding:6px 12px;font-size:11px;font-weight:700;font-family:system-ui,-apple-system,sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,0.35);backdrop-filter:blur(6px);';
    btn.addEventListener('click', openProUpgradeModal);
    document.body.appendChild(btn);
  }

  isProUnlocked().then((pro) => {
    const initBadge = () => updateEditionBadge(pro);
    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', initBadge);
    } else {
      initBadge();
    }
  });

  window.openProjectDeskProModal = openProUpgradeModal;

  function hookProjectsCreate() {
    const api = window.api;
    if (!api || !api.projects || typeof api.projects.create !== 'function') return false;
    if (api.projects.create.__pdFreeWrapped) return true;
    const origCreate = api.projects.create.bind(api.projects);
    const wrappedCreate = async function (data) {
      const pro = await isProUnlocked();
      if (!pro && typeof api.projects.list === 'function') {
        const list = await api.projects.list();
        const nonSample = Array.isArray(list) ? list.filter((p) => !isSampleProject(p)) : [];
        if (nonSample.length >= FREE_MAX_PROJECTS) {
          openProUpgradeModal();
          throw new Error(
            'Batas Project Desk Free: maksimal 3 proyek aktif (tidak termasuk sample-data). Aktifkan License Key Pro (Rp 35.000) untuk proyek tak terbatas.'
          );
        }
      }
      return origCreate(data);
    };
    wrappedCreate.__pdFreeWrapped = true;
    api.projects.create = wrappedCreate;
    return true;
  }

  window.setInterval(hookProjectsCreate, 500);
})();
