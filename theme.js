(() => {
  const key = 'carla-appearance';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;

  try {
    preference = localStorage.getItem(key);
  } catch {
    // The control still works for this visit when storage is unavailable.
  }

  let button;
  function update() {
    const dark = preference === 'dark' || (preference !== 'light' && system.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }

  update();
  system.addEventListener('change', update);
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) {
      preference = event.newValue;
      update();
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('.theme-toggle');
    button.hidden = false;
    update();
    button.addEventListener('click', () => {
      preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      update();
      try {
        localStorage.setItem(key, preference);
      } catch {
        // Retain the in-memory preference for this visit.
      }
    });
  });
})();
