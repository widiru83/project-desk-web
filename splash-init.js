(function () {
  var isLabs = false;
  try {
    isLabs = window.location.pathname.indexOf('/labs/') !== -1;
  } catch (e) {}

  var prefix = isLabs ? 'project_desk_labs:' : '';
  var theme = 'dark';
  var lang = 'en';

  try {
    var savedTheme = localStorage.getItem(prefix + 'project_desk_theme_mode_v1');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      theme = savedTheme;
    }
    var savedLang =
      localStorage.getItem(prefix + 'project_desk_lang_v1') ||
      localStorage.getItem(prefix + 'project_desk_language_v1');
    if (savedLang === 'id' || savedLang === 'en') {
      lang = savedLang;
    }
  } catch (e) {}

  var root = document.documentElement;
  root.setAttribute('data-pd-theme', theme);
  root.setAttribute('data-pd-lang', lang);
  if (isLabs) {
    root.setAttribute('data-pd-channel', 'labs');
  }

  var bootAt = Date.now();
  var dismissed = false;
  var appReady = false;
  var holdTimer = null;
  var failsafeTimer = null;

  var isStandalone = false;
  try {
    isStandalone =
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  } catch (e) {}

  var isReload = false;
  try {
    var navEntries = window.performance && window.performance.getEntriesByType
      ? window.performance.getEntriesByType('navigation')
      : [];
    if (navEntries && navEntries.length > 0 && navEntries[0].type === 'reload') {
      isReload = true;
    }
  } catch (e) {}

  var isFirstSessionVisit = true;
  try {
    if (sessionStorage.getItem(prefix + 'pd_splash_seen_v1') === '1') {
      isFirstSessionVisit = false;
    }
    sessionStorage.setItem(prefix + 'pd_splash_seen_v1', '1');
  } catch (e) {}

  var reducedMotion = false;
  try {
    reducedMotion = Boolean(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  } catch (e) {}

  // Show 3-second splash showcase with live progress bar (instant skip via button/Esc/Enter).
  var targetHoldMs = reducedMotion ? 300 : 3000;
  var rafId = null;

  function updateProgress() {
    if (dismissed) return;
    var elapsed = Date.now() - bootAt;
    var pct = reducedMotion ? 100 : Math.min(100, Math.round((elapsed / targetHoldMs) * 100));
    var fill = document.getElementById('pd-splash-progress-fill');
    var pctEl = document.getElementById('pd-splash-pct');
    var bar = document.getElementById('pd-splash-progressbar');
    if (fill) fill.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '%';
    if (bar) bar.setAttribute('aria-valuenow', String(pct));
    if (pct < 100 && !dismissed && window.requestAnimationFrame) {
      rafId = window.requestAnimationFrame(updateProgress);
    }
  }

  function dismissSplash() {
    if (dismissed) return;
    dismissed = true;
    if (holdTimer) clearTimeout(holdTimer);
    if (failsafeTimer) clearTimeout(failsafeTimer);
    if (rafId && window.cancelAnimationFrame) window.cancelAnimationFrame(rafId);
    var fill = document.getElementById('pd-splash-progress-fill');
    var pctEl = document.getElementById('pd-splash-pct');
    if (fill) fill.style.width = '100%';
    if (pctEl) pctEl.textContent = '100%';
    var el = document.getElementById('pd-boot-splash');
    if (!el) return;
    el.setAttribute('data-dismissing', '1');
    el.style.opacity = '0';
    el.style.pointerEvents = 'none';
    setTimeout(function () {
      if (el && el.parentNode) {
        el.parentNode.removeChild(el);
      }
    }, reducedMotion ? 80 : 240);
  }

  function scheduleReadyDismiss() {
    if (dismissed) return;
    var elapsed = Date.now() - bootAt;
    var remaining = Math.max(0, Math.min(3000, targetHoldMs - elapsed));
    if (holdTimer) clearTimeout(holdTimer);
    holdTimer = setTimeout(dismissSplash, remaining);
  }

  window.addEventListener('project-desk-app-ready', function () {
    appReady = true;
    scheduleReadyDismiss();
  });

  window.addEventListener('DOMContentLoaded', function () {
    var el = document.getElementById('pd-boot-splash');
    if (!el) return;
    var labsBadge = document.getElementById('pd-splash-labs-pill');
    if (labsBadge && isLabs) {
      labsBadge.style.display = 'inline-flex';
    }
    var sub = document.getElementById('pd-splash-subtitle');
    if (sub && lang === 'id') {
      sub.textContent = 'Enam Perspektif. Satu Workspace. Dari Strategi hingga Eksekusi.';
    }
    var statusEl = document.getElementById('pd-splash-status');
    if (statusEl && lang === 'id') {
      statusEl.textContent = 'Memasuki Project Desk...';
    }
    updateProgress();
    var skipBtn = document.getElementById('pd-splash-skip');
    if (skipBtn) {
      skipBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        dismissSplash();
      });
    }
    el.addEventListener('click', dismissSplash);
    if (window.__PD_APP_READY__ && !appReady) {
      appReady = true;
      scheduleReadyDismiss();
    }
  });

  window.addEventListener('keydown', function (e) {
    if (!dismissed && (e.key === 'Escape' || e.key === 'Enter')) {
      dismissSplash();
    }
  });

  // Fail-safe: never trap user even if JS hydration fails
  failsafeTimer = setTimeout(dismissSplash, 5000);
  window.__PD_DISMISS_SPLASH__ = dismissSplash;
})();
