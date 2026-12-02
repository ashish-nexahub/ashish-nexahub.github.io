// Design-system page: print the live value of each token next to its swatch.
// Re-runs on theme change so light/dark values are always accurate.
(function () {
  function toHex(v) {
    const m = v.match(/rgba?\(([^)]+)\)/);
    if (!m) return v;
    const p = m[1].split(',').map(x => parseFloat(x));
    const hex = '#' + p.slice(0, 3).map(n => Math.round(n).toString(16).padStart(2, '0')).join('');
    return p.length > 3 && p[3] < 1 ? hex + ' · ' + Math.round(p[3] * 100) + '%' : hex;
  }
  function paint() {
    const probe = document.createElement('i');
    document.body.appendChild(probe);
    document.querySelectorAll('[data-token]').forEach(el => {
      probe.style.background = 'var(' + el.dataset.token + ')';
      const out = el.querySelector('[data-value]');
      if (out) out.textContent = toHex(getComputedStyle(probe).backgroundColor);
    });
    probe.remove();
  }
  paint();
  document.addEventListener('themechange', () => setTimeout(paint, 60));
})();
