(() => {
  const THEME_KEY = 'royalTheme';
  const THEMES = {
    light: 'light',
    dark: 'dark'
  };

  function isValidTheme(theme) {
    return theme === THEMES.light || theme === THEMES.dark;
  }

  function applyTheme(theme) {
    const isDark = theme === THEMES.dark;
    document.body.classList.toggle('dark-mode', isDark);

    document.querySelectorAll('[data-theme-toggle]').forEach((toggle) => {
      toggle.checked = isDark;
      toggle.setAttribute('aria-checked', String(isDark));
    });
  }

  function getPreferredTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (isValidTheme(savedTheme)) {
      return savedTheme;
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? THEMES.dark : THEMES.light;
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(getPreferredTheme());

    document.querySelectorAll('[data-theme-toggle]').forEach((toggle) => {
      toggle.addEventListener('change', () => {
        const nextTheme = toggle.checked ? THEMES.dark : THEMES.light;
        localStorage.setItem(THEME_KEY, nextTheme);
        applyTheme(nextTheme);
      });
    });

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (event) => {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (isValidTheme(savedTheme)) {
        return;
      }
      applyTheme(event.matches ? THEMES.dark : THEMES.light);
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleSystemThemeChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handleSystemThemeChange);
    }
  });
})();
