import JSZip from 'jszip';
import optionsHtmlRaw from '../../chrome-extension/options.html?raw';
import optionsCssRaw from '../../chrome-extension/options.css?raw';
import optionsJsRaw from '../../chrome-extension/options.js?raw';
import backgroundJsRaw from '../../chrome-extension/background.js?raw';
import localeEnRaw from '../../chrome-extension/_locales/en/messages.json?raw';
import localeZhRaw from '../../chrome-extension/_locales/zh_CN/messages.json?raw';

export type IconType = 'chevron' | 'arrow' | 'top-line' | 'triangle';

export interface ExtensionConfig {
  extensionName: string;
  scrollThreshold: number;
  bottomOffset: number;
  rightOffset: number;
  size: number;
  fontSize: number;
  zIndex: number;
  restOpacity: number;
  hoverLift: number;
  bgColor: string;
  textColor: string;
  borderColor: string;
  useBackdropBlur: boolean;
  iconType: IconType;
  smoothScroll: boolean;
}

export interface StylePreset {
  id: string;
  label: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  useBackdropBlur: boolean;
}

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: 'obsidian',
    label: '深邃墨黑',
    bgColor: '#0f172a',
    textColor: '#ffffff',
    borderColor: 'rgba(255, 255, 255, 0.14)',
    useBackdropBlur: true,
  },
  {
    id: 'frost',
    label: '磨砂极简',
    bgColor: 'rgba(255, 255, 255, 0.92)',
    textColor: '#0f172a',
    borderColor: 'rgba(15, 23, 42, 0.14)',
    useBackdropBlur: true,
  },
  {
    id: 'cobalt',
    label: '钴蓝高亮',
    bgColor: '#2563eb',
    textColor: '#ffffff',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    useBackdropBlur: false,
  },
  {
    id: 'graphite',
    label: '经典炭灰',
    bgColor: '#27272a',
    textColor: '#fafafa',
    borderColor: 'rgba(255, 255, 255, 0.12)',
    useBackdropBlur: false,
  },
];

export const DEFAULT_CONFIG: ExtensionConfig = {
  extensionName: 'Back to Top — Floating Scroll Button',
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

export function generateManifestJson(config: ExtensionConfig): string {
  const customName = config.extensionName.trim();
  const useLocaleName = !customName || customName === DEFAULT_CONFIG.extensionName;
  const manifest = {
    manifest_version: 3,
    default_locale: 'en',
    name: useLocaleName ? '__MSG_extName__' : customName,
    version: '1.0.0',
    description: '__MSG_extDescription__',
    permissions: ['storage'],
    icons: {
      '16': 'icons/icon16.png',
      '48': 'icons/icon48.png',
      '128': 'icons/icon128.png',
    },
    action: {
      default_icon: {
        '16': 'icons/icon16.png',
        '48': 'icons/icon48.png',
        '128': 'icons/icon128.png',
      },
      default_title: useLocaleName ? '__MSG_extName__' : customName,
    },
    background: {
      service_worker: 'background.js',
    },
    options_page: 'options.html',
    options_ui: {
      page: 'options.html',
      open_in_tab: true,
    },
    content_scripts: [
      {
        matches: ['<all_urls>'],
        js: ['content.js'],
        css: ['styles.css'],
        run_at: 'document_idle',
      },
    ],
  };

  return JSON.stringify(manifest, null, 2);
}

export function generateStylesCss(config: ExtensionConfig): string {
  const blurVal = config.useBackdropBlur ? 'blur(8px)' : 'none';

  return `/* 右下角全局返回顶部浮动按钮 / Global bottom-right Back to Top floating button */
.back-to-top {
    position: fixed;
    bottom: var(--btt-bottom, ${config.bottomOffset}px);
    right: var(--btt-right, ${config.rightOffset}px);
    width: var(--btt-size, ${config.size}px);
    height: var(--btt-size, ${config.size}px);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--btt-font-size, ${config.fontSize}px);
    z-index: var(--btt-z-index, ${config.zIndex});
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.2s ease;

    /* 跨站防样式污染与视觉外观 / Cross-site style isolation & appearance */
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    line-height: 1;
    border: 1px solid var(--btt-border, ${config.borderColor});
    background-color: var(--btt-bg, ${config.bgColor});
    color: var(--btt-color, ${config.textColor});
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.18);
    cursor: pointer;
    outline: none;
    user-select: none;
    -webkit-appearance: none;
    appearance: none;
    backdrop-filter: var(--btt-blur, ${blurVal});
    -webkit-backdrop-filter: var(--btt-blur, ${blurVal});
}

.back-to-top.show {
    opacity: var(--btt-opacity, ${config.restOpacity});
    visibility: visible;
}

.back-to-top:hover {
    opacity: 1;
    transform: translateY(var(--btt-hover-lift, -${config.hoverLift}px));
}

.back-to-top:active {
    transform: translateY(0) scale(0.96);
}

.back-to-top:focus-visible {
    outline: 2px solid #2563eb;
    outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
    .back-to-top {
        transition: opacity 0.15s ease, visibility 0.15s ease;
    }
    .back-to-top:hover {
        transform: none;
    }
}
`;
}

function formatDefaultSettingsLiteral(config: ExtensionConfig, includeUiLang: boolean): string {
  const settingsObj: Record<string, unknown> = {
    scrollThreshold: config.scrollThreshold,
    bottomOffset: config.bottomOffset,
    rightOffset: config.rightOffset,
    size: config.size,
    fontSize: config.fontSize,
    zIndex: config.zIndex,
    restOpacity: config.restOpacity,
    hoverLift: config.hoverLift,
    bgColor: config.bgColor,
    textColor: config.textColor,
    borderColor: config.borderColor,
    useBackdropBlur: config.useBackdropBlur,
    iconType: config.iconType,
    smoothScroll: config.smoothScroll,
  };
  if (includeUiLang) {
    settingsObj.uiLang = 'en';
  }
  return JSON.stringify(settingsObj, null, 2)
    .split('\n')
    .map((line, idx) => (idx === 0 ? line : `  ${line}`))
    .join('\n');
}

export function generateContentJs(config: ExtensionConfig): string {
  const defaultLiteral = formatDefaultSettingsLiteral(config, false);

  return `(() => {
  const BUTTON_ID = 'ext-global-back-to-top';

  const DEFAULT_SETTINGS = ${defaultLiteral};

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
    button.style.setProperty('--btt-bottom', \`\${currentSettings.bottomOffset}px\`);
    button.style.setProperty('--btt-right', \`\${currentSettings.rightOffset}px\`);
    button.style.setProperty('--btt-size', \`\${currentSettings.size}px\`);
    button.style.setProperty('--btt-font-size', \`\${currentSettings.fontSize}px\`);
    button.style.setProperty('--btt-z-index', \`\${currentSettings.zIndex}\`);
    button.style.setProperty('--btt-opacity', \`\${currentSettings.restOpacity}\`);
    button.style.setProperty('--btt-hover-lift', \`-\${currentSettings.hoverLift}px\`);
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
`;
}

export function generateOptionsHtml(): string {
  return optionsHtmlRaw;
}

export function generateOptionsCss(): string {
  return optionsCssRaw;
}

export function generateOptionsJs(config: ExtensionConfig): string {
  const defaultLiteral = formatDefaultSettingsLiteral(config, true);
  return optionsJsRaw.replace(
    /const DEFAULT_SETTINGS = \{[\s\S]*?\};/,
    `const DEFAULT_SETTINGS = ${defaultLiteral};`
  );
}

async function renderIconPngBlob(
  size: number,
  bgColor: string,
  textColor: string
): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('无法初始化图标画布');
  }

  const solidBg = bgColor.startsWith('rgba(255') ? '#0f172a' : bgColor;
  const solidFg = bgColor.startsWith('rgba(255') ? '#ffffff' : textColor;

  const radius = Math.round(size * 0.24);
  ctx.beginPath();
  ctx.moveTo(radius, 0);
  ctx.lineTo(size - radius, 0);
  ctx.quadraticCurveTo(size, 0, size, radius);
  ctx.lineTo(size, size - radius);
  ctx.quadraticCurveTo(size, size, size - radius, size);
  ctx.lineTo(radius, size);
  ctx.quadraticCurveTo(0, size, 0, size - radius);
  ctx.lineTo(0, radius);
  ctx.quadraticCurveTo(0, 0, radius, 0);
  ctx.closePath();
  ctx.fillStyle = solidBg;
  ctx.fill();

  ctx.strokeStyle = solidFg;
  ctx.lineWidth = Math.max(1.75, size * 0.11);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(size * 0.28, size * 0.58);
  ctx.lineTo(size * 0.5, size * 0.34);
  ctx.lineTo(size * 0.72, size * 0.58);
  ctx.stroke();

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('生成 PNG 图标失败'));
      }
    }, 'image/png');
  });
}

export async function buildExtensionZip(config: ExtensionConfig): Promise<Blob> {
  const zip = new JSZip();
  zip.file('manifest.json', generateManifestJson(config));
  zip.file('background.js', backgroundJsRaw);
  zip.file('content.js', generateContentJs(config));
  zip.file('styles.css', generateStylesCss(config));
  zip.file('options.html', generateOptionsHtml());
  zip.file('options.css', generateOptionsCss());
  zip.file('options.js', generateOptionsJs(config));

  const localesFolder = zip.folder('_locales');
  localesFolder?.folder('en')?.file('messages.json', localeEnRaw);
  localesFolder?.folder('zh_CN')?.file('messages.json', localeZhRaw);

  const [icon16, icon48, icon128] = await Promise.all([
    renderIconPngBlob(16, config.bgColor, config.textColor),
    renderIconPngBlob(48, config.bgColor, config.textColor),
    renderIconPngBlob(128, config.bgColor, config.textColor),
  ]);

  const iconsFolder = zip.folder('icons');
  if (iconsFolder) {
    iconsFolder.file('icon16.png', icon16);
    iconsFolder.file('icon48.png', icon48);
    iconsFolder.file('icon128.png', icon128);
  }

  return zip.generateAsync({ type: 'blob' });
}
