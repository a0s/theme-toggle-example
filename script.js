window.ThemeManager = {
  currentTheme: 'system',

  init() {
    this.loadTheme();
    this.createThemeToggle();
    this.setupSystemThemeListener();

    setTimeout(() => {
      this.applyTheme();
    }, 0);
  },

  loadTheme() {
    const savedTheme = localStorage.getItem('theme-preference');
    if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
      this.currentTheme = savedTheme;
    }
    this.applyTheme();
  },

  saveTheme(theme) {
    localStorage.setItem('theme-preference', theme);
  },

  applyTheme() {
    const html = document.documentElement;

    html.removeAttribute('data-theme');

    if (this.currentTheme === 'system') {
      html.setAttribute('data-theme', 'system');
    } else {
      html.setAttribute('data-theme', this.currentTheme);
    }

    this.updateTogglePosition();
  },

  setTheme(theme) {
    if (!['light', 'dark', 'system'].includes(theme)) {
      console.error('Invalid theme:', theme);
      return;
    }

    this.currentTheme = theme;
    this.saveTheme(theme);
    this.applyTheme();
  },

  createThemeToggle() {
    if (document.getElementById('theme-toggle')) {
      return;
    }

    const toggleHTML = `
      <div class="theme-toggle" id="theme-toggle">
        <span class="theme-toggle-label">Theme</span>
        <div class="theme-toggle-switch" id="theme-toggle-switch">
          <div class="theme-toggle-slider" id="theme-toggle-slider"></div>
          <div class="theme-toggle-options">
            <span class="theme-toggle-option" data-theme="light">☀️</span>
            <span class="theme-toggle-option" data-theme="system">🖥️</span>
            <span class="theme-toggle-option" data-theme="dark">🌙</span>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('afterbegin', toggleHTML);

    const options = document.querySelectorAll('.theme-toggle-option');
    options.forEach(option => {
      option.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const theme = option.getAttribute('data-theme');
        this.setTheme(theme);
      });
    });
  },

  updateTogglePosition() {
    const toggleSwitch = document.getElementById('theme-toggle-switch');

    if (!toggleSwitch) {
      return;
    }

    toggleSwitch.classList.remove('light', 'system', 'dark');
    toggleSwitch.classList.add(this.currentTheme);
  },

  setupSystemThemeListener() {
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', () => {
        if (this.currentTheme === 'system') {
          this.applyTheme();
        }
      });
    }
  },

  getCurrentTheme() {
    return this.currentTheme;
  },

  isDarkMode() {
    if (this.currentTheme === 'dark') {
      return true;
    } else if (this.currentTheme === 'light') {
      return false;
    } else {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
  }
};

ThemeManager.loadTheme();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.createThemeToggle();
    ThemeManager.setupSystemThemeListener();
    ThemeManager.applyTheme();
  });
} else {
  ThemeManager.createThemeToggle();
  ThemeManager.setupSystemThemeListener();
  ThemeManager.applyTheme();
}
