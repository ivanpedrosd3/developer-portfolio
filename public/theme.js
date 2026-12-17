(() => {
  const key = 'developer-portfolio-theme';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = null;
  try {
    const saved = window.localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch { /* Storage may be unavailable in private browsing. */ }

  const getTheme = () => preference || (system.matches ? 'dark' : 'light');
  let button;
  function applyTheme() {
    const theme = getTheme();
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101b19' : '#f6f5ef');
    button?.setAttribute('aria-pressed', String(theme === 'dark'));
  }
  // Apply before the stylesheet paints, including on language switches.
  applyTheme();

  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('.theme-toggle');
    if (!button) return;
    applyTheme();
    button.hidden = false;
    button.addEventListener('click', () => {
      preference = getTheme() === 'dark' ? 'light' : 'dark';
      try { window.localStorage.setItem(key, preference); } catch { /* Keep the current session theme. */ }
      applyTheme();
    });
  });
  system.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    preference = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
    applyTheme();
  });
})();
