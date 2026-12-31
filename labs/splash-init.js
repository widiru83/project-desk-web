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

  // Always show full polished hold on hard refresh (reload) or standalone PWA launch;
  // keep first browser tab visit crisp (~450ms) and warm repeats instant (~250ms).
  var targetHoldMs = reducedMotion
    ? 150
    : isReload || isStandalone
      ? 1100
      : isFirstSessionVisit
        ? 450
        : 250;

  function dismissSplash() {
    if (dismissed) return;
    dismissed = true;
    if (holdTimer) clearTimeout(holdTimer);
    if (failsafeTimer) clearTimeout(failsafeTimer);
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
    var remaining = Math.max(0, Math.min(1500, targetHoldMs - elapsed));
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
  failsafeTimer = setTimeout(dismissSplash, 3800);
  window.__PD_DISMISS_SPLASH__ = dismissSplash;
})();
