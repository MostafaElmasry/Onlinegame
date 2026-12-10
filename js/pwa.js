/* Shared PWA helper — loaded by the launcher and by every game page.
 * 1) Registers the service worker (scope = app root, works under /Onlinegame/ on GitHub Pages).
 * 2) Once per app session, asks the service worker to refresh its offline copy (auto-update).
 * 3) Inside a game, adds a small floating "home" button back to the launcher.
 */
(function () {
  // Resolve the app root from this script's own URL (…/js/pwa.js -> …/)
  var me = document.currentScript && document.currentScript.src;
  var root = me ? new URL('../', me).href : new URL('./', location.href).href;

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(root + 'sw.js', { scope: root }).catch(function (e) {
        console.warn('SW registration failed', e);
      });
      // Auto-update: refresh the offline copy once per app session while online
      try {
        if (navigator.onLine && !sessionStorage.getItem('fg-refreshed')) {
          navigator.serviceWorker.ready.then(function (reg) {
            if (reg.active) { reg.active.postMessage('REFRESH'); sessionStorage.setItem('fg-refreshed', '1'); }
          });
        }
      } catch (e) {}
    });
  }

  // Home button only inside game pages
  if (location.href.indexOf('/games/') === -1) return;

  var css = document.createElement('style');
  css.textContent =
    '#fg-home{position:fixed;z-index:2147483000;left:calc(10px + env(safe-area-inset-left));' +
    'bottom:calc(10px + env(safe-area-inset-bottom));width:46px;height:46px;border-radius:50%;' +
    'display:flex;align-items:center;justify-content:center;text-decoration:none;font-size:22px;' +
    'background:rgba(15,118,110,.92);color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25);opacity:.85;' +
    'transition:opacity .2s,transform .2s;-webkit-tap-highlight-color:transparent}' +
    '#fg-home:hover,#fg-home:focus-visible{opacity:1;transform:scale(1.06)}' +
    '@media print{#fg-home{display:none}}';
  document.head.appendChild(css);

  function addBtn() {
    if (document.getElementById('fg-home')) return;
    var a = document.createElement('a');
    a.id = 'fg-home';
    a.href = root;
    a.title = 'الرئيسية / Home';
    a.setAttribute('aria-label', 'الرئيسية / Home');
    a.textContent = '🏠';
    document.body.appendChild(a);
  }
  if (document.body) addBtn(); else document.addEventListener('DOMContentLoaded', addBtn);
})();
