(() => {
  const BUTTON_ID = 'ext-global-back-to-top';

  const DEFAULT_SETTINGS = {
    scrollThreshold: 240,
    bottomOffset: 30,
    rightOffset: 30,
    size: 44,
    fontSize: 20,
    zIndex: 1040,
    restOpacity: 0.85,
    hoverLift: 4,
    bgColor: '#0f172a',
    textColor: '#ffffff',
    borderColor: 'rgba(255, 255, 255, 0.14)',
    useBackdropBlur: true,
    iconType: 'chevron',
    smoothScroll: true,
  };

  if (document.getElementById(BUTTON_ID)) return;

  const ICONS = {
    chevron:
      '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>',
    arrow:
      '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>',
    'top-line':
      '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14"/><path d="m17 14-5-5-5 5"/><path d="M12 9v11"/></svg>',
    triangle: '▲',
  };

  let currentSettings = { ...DEFAULT_SETTINGS };

  const button = document.createElement('button');
  button.id = BUTTON_ID;
  button.type = 'button';
  button.className = 'back-to-top';
  button.setAttribute('aria-label', 'Back to top');
  button.title = 'Back to top';

  const applySettings = (settings) => {
    currentSettings = { ...DEFAULT_SETTINGS, ...settings };
    button.style.setProperty('--btt-bottom', `${currentSettings.bottomOffset}px`);
    button.style.setProperty('--btt-right', `${currentSettings.rightOffset}px`);
    button.style.setProperty('--btt-size', `${currentSettings.size}px`);
    button.style.setProperty('--btt-font-size', `${currentSettings.fontSize}px`);
    button.style.setProperty('--btt-z-index', `${currentSettings.zIndex}`);
    button.style.setProperty('--btt-opacity', `${currentSettings.restOpacity}`);
    button.style.setProperty('--btt-hover-lift', `-${currentSettings.hoverLift}px`);
    button.style.setProperty('--btt-bg', currentSettings.bgColor);
    button.style.setProperty('--btt-color', currentSettings.textColor);
    button.style.setProperty('--btt-border', currentSettings.borderColor);
    button.style.setProperty(
      '--btt-blur',
      currentSettings.useBackdropBlur ? 'blur(8px)' : 'none'
    );
    button.innerHTML = ICONS[currentSettings.iconType] || ICONS.chevron;
  };

  applySettings(DEFAULT_SETTINGS);

  const mountTarget = document.body || document.documentElement;
  if (!mountTarget) return;
  mountTarget.appendChild(button);

  const getScrollTop = () =>
    window.scrollY ||
    document.documentElement.scrollTop ||
    (document.body ? document.body.scrollTop : 0) ||
    0;

  let ticking = false;

  const updateVisibility = () => {
    const scrolled = getScrollTop();
    if (scrolled > Number(currentSettings.scrollThreshold)) {
      button.classList.add('show');
    } else {
      button.classList.remove('show');
    }
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateVisibility);
      ticking = true;
    }
  };

  button.addEventListener('click', () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = currentSettings.smoothScroll && !reduced ? 'smooth' : 'auto';
    window.scrollTo({
      top: 0,
      behavior,
    });
  });

  window.addEventListener('scroll', onScroll, { passive: true });

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(DEFAULT_SETTINGS, (stored) => {
      if (!chrome.runtime.lastError && stored) {
        applySettings(stored);
        updateVisibility();
      }
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== 'sync') return;
      const next = { ...currentSettings };
      let changed = false;
      for (const key of Object.keys(DEFAULT_SETTINGS)) {
        if (changes[key] && changes[key].newValue !== undefined) {
          next[key] = changes[key].newValue;
          changed = true;
        }
      }
      if (changed) {
        applySettings(next);
        updateVisibility();
      }
    });
  } else {
    updateVisibility();
  }
})();
