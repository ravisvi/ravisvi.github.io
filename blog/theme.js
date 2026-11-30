/**
 * Resolves the initial color theme from localStorage or the OS preference, defaulting to dark.
 * @returns {string} Active theme name ('light' or 'dark').
 */
function resolveBlogTheme() {
  try {
    const saved = window.localStorage.getItem('ravisvi-theme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch (err) {
    // Ignore storage access errors in restricted browsing contexts.
  }
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  return prefersLight ? 'light' : 'dark';
}

/**
 * Applies the selected theme to the root HTML element and updates the toggle button label.
 * @param {string} theme - Target theme identifier ('dark' or 'light').
 * @param {HTMLButtonElement | null} modeBtn - Toggle button displaying the opposite mode.
 * @returns {void}
 */
function applyBlogTheme(theme, modeBtn) {
  document.documentElement.setAttribute('data-theme', theme);
  if (modeBtn) {
    modeBtn.textContent = theme === 'dark' ? 'Light' : 'Dark';
  }
}

/**
 * Persists a user-selected theme to localStorage when available.
 * @param {string} theme - Theme identifier ('dark' or 'light') to persist.
 * @returns {void}
 */
function saveBlogTheme(theme) {
  try {
    window.localStorage.setItem('ravisvi-theme', theme);
  } catch (err) {
    // Ignore storage quota or privacy-mode failures.
  }
}

/**
 * Initializes blog theme synchronization and wires click toggling for the mode button.
 * @returns {void}
 */
function initBlogTheme() {
  const modeBtn = document.getElementById('modeToggleBtn');
  applyBlogTheme(resolveBlogTheme(), modeBtn);

  if (modeBtn) {
    modeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      saveBlogTheme(next);
      applyBlogTheme(next, modeBtn);
    });
  }
}

initBlogTheme();
