// Light / dark theme toggle.
// The initial theme is applied by a tiny inline script in <head> (no flash on load).
// This file wires the toggle button and follows the OS setting until the visitor chooses.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themeToggle');
  var meta = document.querySelector('meta[name="theme-color"]');
  var colors = { light: '#ffffff', dark: '#0b1220' };

  function apply(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (meta) meta.setAttribute('content', colors[theme]);
    if (btn) btn.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode');
    if (persist) {
      try { localStorage.setItem('theme', theme); } catch (e) { /* storage blocked */ }
    }
    document.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
  }

  apply(root.getAttribute('data-theme') || 'light', false);

  if (btn) {
    btn.addEventListener('click', function () {
      apply(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
  }

  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var onSystemChange = function (e) {
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) { /* ignore */ }
    if (!saved) apply(e.matches ? 'dark' : 'light', false);
  };
  if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
})();
