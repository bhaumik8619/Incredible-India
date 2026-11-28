// theme.js - shared for all pages
(function () {
  const chk = document.getElementById('themeToggle');
  const body = document.body;

  // Load saved theme
  const saved = localStorage.getItem('theme');

  if (!saved) {
    // if no saved preference, follow system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      body.classList.add('dark-mode');
      if (chk) chk.checked = true;
    }
  } else if (saved === 'dark') {
    body.classList.add('dark-mode');
    if (chk) chk.checked = true;
  }

  // If toggle exists, sync it (checkbox might be added after DOM load)
  function bindToggle() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;
    // ensure checkbox reflects current class
    toggle.checked = body.classList.contains('dark-mode');

    toggle.addEventListener('change', () => {
      body.classList.toggle('dark-mode', toggle.checked);
      localStorage.setItem('theme', toggle.checked ? 'dark' : 'light');
    });
  }

  // Try to bind after DOM loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindToggle);
  } else {
    bindToggle();
  }

  // optional: respond to system changes if user didn't choose explicitly
  window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    const savedNow = localStorage.getItem('theme');
    if (!savedNow) { // only change automatically if user hasn't picked
      if (e.matches) {
        body.classList.add('dark-mode');
        const t = document.getElementById('themeToggle'); if (t) t.checked = true;
      } else {
        body.classList.remove('dark-mode');
        const t = document.getElementById('themeToggle'); if (t) t.checked = false;
      }
    }
  });

})();
