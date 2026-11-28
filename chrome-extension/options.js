(() => {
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
    uiLang: 'en',
  };

  const PRESETS = {
    obsidian: {
      bgColor: '#0f172a',
      textColor: '#ffffff',
      borderColor: 'rgba(255, 255, 255, 0.14)',
      useBackdropBlur: true,
    },
    frost: {
      bgColor: 'rgba(255, 255, 255, 0.92)',
      textColor: '#0f172a',
      borderColor: 'rgba(15, 23, 42, 0.14)',
      useBackdropBlur: true,
    },
    cobalt: {
      bgColor: '#2563eb',
      textColor: '#ffffff',
      borderColor: 'rgba(255, 255, 255, 0.2)',
      useBackdropBlur: false,
    },
    graphite: {
      bgColor: '#27272a',
      textColor: '#fafafa',
      borderColor: 'rgba(255, 255, 255, 0.12)',
      useBackdropBlur: false,
    },
  };

  const ICONS = {
    chevron:
      '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>',
    arrow:
      '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>',
    'top-line':
      '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14"/><path d="m17 14-5-5-5 5"/><path d="M12 9v11"/></svg>',
    triangle: '▲',
  };

  const I18N = {
    en: {
      docTitle: 'Back to Top — Extension Options',
      navGithub: 'GitHub',
      metaSubtitle: 'Extension Settings · Syncs automatically across open tabs',
      pageTitle: 'Customize Floating Button',
      resetBtn: 'Reset Defaults',
      savedMsg: 'Saved',
      resetMsg: 'Restored defaults',
      configHeading: 'Appearance & Behavior',
      configDesc: 'Changes apply immediately to the preview and all open browser tabs.',
      iconStyleLabel: 'Icon Style',
      iconChevron: 'Chevron',
      iconArrow: 'Arrow',
      iconTopLine: 'Top Line',
      iconTriangle: 'Triangle',
      presetsLabel: 'Color Presets',
      presetObsidian: 'Obsidian',
      presetFrost: 'Frost',
      presetCobalt: 'Cobalt',
      presetGraphite: 'Graphite',
      bgColorLabel: 'Background',
      fgColorLabel: 'Icon Color',
      blurLabel: 'Enable backdrop blur (frosted glass)',
      sizeLabel: 'Button Size',
      bottomLabel: 'Bottom',
      rightLabel: 'Right',
      fontSizeLabel: 'Icon Size (px)',
      zIndexLabel: 'z-index',
      thresholdLabel: 'Scroll Show Threshold',
      opacityLabel: 'Opacity',
      liftLabel: 'Hover Lift',
      smoothScrollLabel: 'Smooth scroll animation',
      previewTitle: 'Live Interactive Preview',
      themeLight: 'Light Page',
      themeDark: 'Dark Page',
      scrollBottomBtn: 'Scroll to Bottom',
      scrollReadoutPrefix: 'Scroll offset:',
      thresholdPrefix: 'Threshold:',
      statePrefix: 'Button:',
      stateVisible: 'Visible (.show)',
      stateHidden: 'Hidden',
      previewKicker: 'Interactive Sandbox · Scroll down to test the floating button',
      previewH1: 'Smooth Return to Top on Any Website',
      previewP1:
        'Scroll inside this preview viewport or click "Scroll to Bottom" above. Once the scroll offset crosses your configured threshold, the floating button fades in at the bottom-right corner using your custom dimensions, colors, and hover animation.',
      previewBoxTitle: 'How it behaves in your browser',
      previewLi1: 'Passive scroll listeners throttled via requestAnimationFrame keep scrolling smooth.',
      previewLi2: 'Settings saved here sync across Chrome & Edge tabs instantly via chrome.storage.sync.',
      previewLi3: 'Respects prefers-reduced-motion accessibility preferences automatically.',
      previewH2a: '01. Real-Time Style Isolation',
      previewP2:
        'Explicit box-sizing, circular radius, and appearance resets prevent third-party website stylesheets from distorting the button shape or alignment across blogs, documentation, and web apps.',
      previewH2b: '02. Hover Elevation & Opacity',
      previewP3:
        'At rest, the button stays subtly translucent so reading remains unobstructed. Hovering brings opacity to 1.0 and lifts the button smoothly upward by your configured offset.',
      previewH2c: '03. Scroll Position Detection',
      previewP4:
        'Different websites attach their primary scroll container to either documentElement or body. Reading window.scrollY alongside both fallback properties ensures reliable triggering on news portals, wikis, and single-page applications.',
      previewH2d: '04. Zero-Bloat Manifest V3 Architecture',
      previewP5:
        'Only the storage permission is requested to synchronize your preferred diameter, offsets, colors, and scroll threshold across Chrome and Microsoft Edge. No background telemetry, cookies, or external network requests are ever made.',
      previewH2e: '05. Smooth Keyboard & Pointer Accessibility',
      previewP6:
        'The injected control uses a native button element with an accessible label, focus-visible ring, and automatic support for reduced-motion preferences so returning to the top feels natural for every visitor.',
      previewH2f: '06. Bottom of Preview Page',
      previewP7:
        'You have reached the bottom of the sample article. Hover over the floating button in the bottom-right corner and click it to test returning smoothly to the top.',
      generatedCssTitle: 'Generated Reference CSS',
      copyCssBtn: 'Copy CSS',
      copiedCssBtn: 'Copied',
      footerLeft: 'Back to Top Extension · Local & Sync Storage Only',
      footerGithub: 'View Source on GitHub',
    },
    zh: {
      docTitle: '返回顶部悬浮按钮 — 扩展设置',
      navGithub: 'GitHub',
      metaSubtitle: '扩展设置 · 修改后自动同步到所有已打开的网页标签',
      pageTitle: '自定义悬浮按钮外观',
      resetBtn: '恢复默认',
      savedMsg: '已自动保存',
      resetMsg: '已恢复默认参数',
      configHeading: '外观与交互参数',
      configDesc: '所有调整都会即时呈现在右侧预览窗口，并同步至浏览器标签页。',
      iconStyleLabel: '按钮图标样式',
      iconChevron: '尖角箭头',
      iconArrow: '直线箭头',
      iconTopLine: '置顶图标',
      iconTriangle: '三角符号',
      presetsLabel: '配色方案',
      presetObsidian: '深邃墨黑',
      presetFrost: '磨砂极简',
      presetCobalt: '钴蓝高亮',
      presetGraphite: '经典炭灰',
      bgColorLabel: '背景色',
      fgColorLabel: '图标颜色',
      blurLabel: '启用背景毛玻璃模糊 (backdrop-filter)',
      sizeLabel: '按钮直径',
      bottomLabel: '底部距离',
      rightLabel: '右侧距离',
      fontSizeLabel: '图标字号 (px)',
      zIndexLabel: '层级 (z-index)',
      thresholdLabel: '滚动显示阈值',
      opacityLabel: '常态透明度',
      liftLabel: '悬停上移',
      smoothScrollLabel: '点击平滑滚动至顶部',
      previewTitle: '实时交互预览',
      themeLight: '浅色网页',
      themeDark: '深色网页',
      scrollBottomBtn: '滚至底部测试',
      scrollReadoutPrefix: '当前滚动:',
      thresholdPrefix: '触发阈值:',
      statePrefix: '按钮状态:',
      stateVisible: '已显示 (.show)',
      stateHidden: '隐藏中',
      previewKicker: '交互沙盒 · 在下方页面中滚动以测试悬浮按钮',
      previewH1: '在任意网站实现平滑返回顶部',
      previewP1:
        '请在此预览区域内向下滚动鼠标滚轮，或点击右上角「滚至底部测试」按钮。当滚动距离超过设定的阈值时，右下角会渐显返回顶部悬浮按钮。',
      previewBoxTitle: '浏览器中的运行机制',
      previewLi1: '采用 passive 滚动监听与 requestAnimationFrame 节流，不拖慢页面帧率。',
      previewLi2: '设置通过 chrome.storage.sync 自动同步到 Chrome 与 Edge 的所有网页标签。',
      previewLi3: '自动遵循系统 prefers-reduced-motion 无障碍动画偏好。',
      previewH2a: '01. 跨站样式隔离',
      previewP2:
        '通过显式声明 box-sizing、圆角、边距与 appearance 重置，确保各类博客、文档与后台网站的全局样式不会破坏按钮的圆形外观与居中对齐。',
      previewH2b: '02. 悬停抬升与透明度过渡',
      previewP3:
        '静态下按钮保持柔和半透明以免遮挡阅读视线；鼠标悬停时透明度恢复至 1.0 并向上轻盈抬升指定像素，点击立即触发平滑返回顶部。',
      previewH2c: '03. 多类型网页滚动兼容',
      previewP4:
        '不同网站可能将主滚动容器挂载在 documentElement 或 body 上。扩展同时兼容读取 window.scrollY 与两者的 scrollTop 属性，确保在技术文档、新闻门户和单页应用中都能稳定触发。',
      previewH2d: '04. 极简安全的 Manifest V3 架构',
      previewP5:
        '扩展仅申请 storage 权限，用于跨标签页同步按钮尺寸、颜色、边距和触发阈值等外观配置。运行全程完全在本地完成，不读取网页正文，不产生任何统计埋点或外部网络请求。',
      previewH2e: '05. 键盘焦点与无障碍支持',
      previewP6:
        '悬浮按钮使用原生 button 语义标签构建，内置 aria-label 无障碍标注、键盘焦点轮廓提示，并自动适配系统减少动态效果偏好，兼顾日常浏览与无障碍访问体验。',
      previewH2f: '06. 到达预览页面底部',
      previewP7:
        '现在已滚动到示例文章底部（可触发 240px 以上乃至最高 600px 阈值测试）。请将鼠标悬停于右下角按钮上方观察抬升效果，并点击体验平滑回到页面顶部。',
      generatedCssTitle: '生成的参考 CSS 代码',
      copyCssBtn: '复制 CSS',
      copiedCssBtn: '已复制',
      footerLeft: 'Back to Top 扩展程序 · 仅本地与浏览器同步存储',
      footerGithub: '访问 GitHub 开源仓库',
    },
  };

  let state = { ...DEFAULT_SETTINGS };
  let saveTimer = null;

  const $ = (id) => document.getElementById(id);

  const el = {
    langEn: $('lang-en'),
    langZh: $('lang-zh'),
    saveStatus: $('save-status'),
    resetBtn: $('reset-btn'),
    iconBtns: Array.from(document.querySelectorAll('#icon-options .seg-btn')),
    presetBtns: Array.from(document.querySelectorAll('#preset-grid .preset-btn')),
    bgColorPicker: $('bg-color-picker'),
    bgColorText: $('bg-color-text'),
    fgColorPicker: $('fg-color-picker'),
    fgColorText: $('fg-color-text'),
    useBlur: $('use-blur'),
    sizeRange: $('size-range'),
    sizeVal: $('size-val'),
    bottomRange: $('bottom-range'),
    bottomVal: $('bottom-val'),
    rightRange: $('right-range'),
    rightVal: $('right-val'),
    fontSizeInput: $('font-size-input'),
    zIndexInput: $('z-index-input'),
    thresholdRange: $('threshold-range'),
    thresholdVal: $('threshold-val'),
    opacityRange: $('opacity-range'),
    opacityVal: $('opacity-val'),
    liftRange: $('lift-range'),
    liftVal: $('lift-val'),
    smoothScroll: $('smooth-scroll'),
    themeLight: $('theme-light'),
    themeDark: $('theme-dark'),
    scrollBottomBtn: $('scroll-bottom-btn'),
    previewScroller: $('preview-scroller'),
    previewBtn: $('preview-btt-btn'),
    scrollReadout: $('scroll-y-readout'),
    thresholdReadout: $('threshold-readout'),
    stateReadout: $('button-state-readout'),
    cssOutput: $('css-code-output'),
    copyCssBtn: $('copy-css-btn'),
  };

  function isHexColor(val) {
    return /^#[0-9a-fA-F]{6}$/.test(val);
  }

  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = dict.docTitle;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key && dict[key]) {
        node.textContent = dict[key];
      }
    });

    el.langEn.classList.toggle('active', lang === 'en');
    el.langZh.classList.toggle('active', lang === 'zh');
    updateScrollTelemetry();
  }

  function buildGeneratedCss() {
    const blurLine = state.useBackdropBlur
      ? '\n    backdrop-filter: blur(8px);\n    -webkit-backdrop-filter: blur(8px);'
      : '';
    return `/* 右下角全局返回顶部浮动按钮 */
.back-to-top {
    position: fixed;
    bottom: ${state.bottomOffset}px;
    right: ${state.rightOffset}px;
    width: ${state.size}px;
    height: ${state.size}px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${state.fontSize}px;
    z-index: ${state.zIndex};
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.2s ease;
    background-color: ${state.bgColor};
    color: ${state.textColor};
    border: 1px solid ${state.borderColor};${blurLine}
}
.back-to-top.show {
    opacity: ${state.restOpacity};
    visibility: visible;
}
.back-to-top:hover {
    opacity: 1;
    transform: translateY(-${state.hoverLift}px);
}`;
  }

  function syncUiFromState() {
    el.iconBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.icon === state.iconType);
    });

    el.presetBtns.forEach((btn) => {
      const preset = PRESETS[btn.dataset.preset];
      const match =
        preset &&
        preset.bgColor === state.bgColor &&
        preset.textColor === state.textColor;
      btn.classList.toggle('active', Boolean(match));
    });

    el.bgColorText.value = state.bgColor;
    el.bgColorPicker.value = isHexColor(state.bgColor) ? state.bgColor : '#0f172a';
    el.fgColorText.value = state.textColor;
    el.fgColorPicker.value = isHexColor(state.textColor) ? state.textColor : '#ffffff';
    el.useBlur.checked = Boolean(state.useBackdropBlur);

    el.sizeRange.value = String(state.size);
    el.sizeVal.textContent = `${state.size} px`;
    el.bottomRange.value = String(state.bottomOffset);
    el.bottomVal.textContent = `${state.bottomOffset}px`;
    el.rightRange.value = String(state.rightOffset);
    el.rightVal.textContent = `${state.rightOffset}px`;
    el.fontSizeInput.value = String(state.fontSize);
    el.zIndexInput.value = String(state.zIndex);

    el.thresholdRange.value = String(state.scrollThreshold);
    el.thresholdVal.textContent = `${state.scrollThreshold} px`;
    el.thresholdReadout.textContent = `${state.scrollThreshold} px`;
    el.opacityRange.value = String(state.restOpacity);
    el.opacityVal.textContent = Number(state.restOpacity).toFixed(2);
    el.liftRange.value = String(state.hoverLift);
    el.liftVal.textContent = `-${state.hoverLift}px`;
    el.smoothScroll.checked = Boolean(state.smoothScroll);

    // Apply live styles to preview button
    const btn = el.previewBtn;
    btn.style.setProperty('--btt-bottom', `${state.bottomOffset}px`);
    btn.style.setProperty('--btt-right', `${state.rightOffset}px`);
    btn.style.setProperty('--btt-size', `${state.size}px`);
    btn.style.setProperty('--btt-font-size', `${state.fontSize}px`);
    btn.style.setProperty('--btt-opacity', `${state.restOpacity}`);
    btn.style.setProperty('--btt-hover-lift', `-${state.hoverLift}px`);
    btn.style.setProperty('--btt-bg', state.bgColor);
    btn.style.setProperty('--btt-color', state.textColor);
    btn.style.setProperty('--btt-border', state.borderColor);
    btn.style.setProperty('--btt-blur', state.useBackdropBlur ? 'blur(8px)' : 'none');
    btn.innerHTML = ICONS[state.iconType] || ICONS.chevron;

    el.cssOutput.textContent = buildGeneratedCss();
    updateScrollTelemetry();
  }

  function updateScrollTelemetry() {
    const scrolled = Math.round(el.previewScroller.scrollTop);
    const visible = scrolled > Number(state.scrollThreshold);
    const dict = I18N[state.uiLang] || I18N.en;

    el.scrollReadout.textContent = `${scrolled} px`;
    el.previewBtn.classList.toggle('show', visible);
    el.stateReadout.textContent = visible ? dict.stateVisible : dict.stateHidden;
    el.stateReadout.className = visible ? 'state-visible' : 'state-hidden';
  }

  function showStatus(msgKey) {
    const dict = I18N[state.uiLang] || I18N.en;
    el.saveStatus.textContent = dict[msgKey] || '';
    if (saveTimer) window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => {
      el.saveStatus.textContent = '';
    }, 1800);
  }

  function saveState(msgKey = 'savedMsg') {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.set(state, () => {
        showStatus(msgKey);
      });
    } else {
      try {
        localStorage.setItem('btt_extension_settings', JSON.stringify(state));
      } catch {
        // ignore storage errors
      }
      showStatus(msgKey);
    }
  }

  function updateField(key, value) {
    state = { ...state, [key]: value };
    syncUiFromState();
    saveState();
  }

  function bindEvents() {
    el.langEn.addEventListener('click', () => {
      state.uiLang = 'en';
      applyLanguage('en');
      saveState();
    });

    el.langZh.addEventListener('click', () => {
      state.uiLang = 'zh';
      applyLanguage('zh');
      saveState();
    });

    el.resetBtn.addEventListener('click', () => {
      const currentLang = state.uiLang;
      state = { ...DEFAULT_SETTINGS, uiLang: currentLang };
      syncUiFromState();
      saveState('resetMsg');
    });

    el.iconBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        updateField('iconType', btn.dataset.icon || 'chevron');
      });
    });

    el.presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = PRESETS[btn.dataset.preset];
        if (!preset) return;
        state = { ...state, ...preset };
        syncUiFromState();
        saveState();
      });
    });

    el.bgColorPicker.addEventListener('input', (e) => updateField('bgColor', e.target.value));
    el.bgColorText.addEventListener('change', (e) => {
      if (e.target.value.trim()) updateField('bgColor', e.target.value.trim());
    });
    el.fgColorPicker.addEventListener('input', (e) => updateField('textColor', e.target.value));
    el.fgColorText.addEventListener('change', (e) => {
      if (e.target.value.trim()) updateField('textColor', e.target.value.trim());
    });
    el.useBlur.addEventListener('change', (e) => updateField('useBackdropBlur', e.target.checked));

    el.sizeRange.addEventListener('input', (e) => updateField('size', Number(e.target.value)));
    el.bottomRange.addEventListener('input', (e) =>
      updateField('bottomOffset', Number(e.target.value))
    );
    el.rightRange.addEventListener('input', (e) =>
      updateField('rightOffset', Number(e.target.value))
    );
    el.fontSizeInput.addEventListener('change', (e) =>
      updateField('fontSize', Math.max(12, Number(e.target.value) || 20))
    );
    el.zIndexInput.addEventListener('change', (e) =>
      updateField('zIndex', Math.max(1, Number(e.target.value) || 1040))
    );

    el.thresholdRange.addEventListener('input', (e) =>
      updateField('scrollThreshold', Number(e.target.value))
    );
    el.opacityRange.addEventListener('input', (e) =>
      updateField('restOpacity', Number(e.target.value))
    );
    el.liftRange.addEventListener('input', (e) => updateField('hoverLift', Number(e.target.value)));
    el.smoothScroll.addEventListener('change', (e) =>
      updateField('smoothScroll', e.target.checked)
    );

    el.themeLight.addEventListener('click', () => {
      el.previewScroller.classList.remove('dark');
      el.themeLight.classList.add('active');
      el.themeDark.classList.remove('active');
    });

    el.themeDark.addEventListener('click', () => {
      el.previewScroller.classList.add('dark');
      el.themeDark.classList.add('active');
      el.themeLight.classList.remove('active');
    });

    el.scrollBottomBtn.addEventListener('click', () => {
      el.previewScroller.scrollTo({
        top: el.previewScroller.scrollHeight,
        behavior: 'smooth',
      });
    });

    el.previewScroller.addEventListener('scroll', updateScrollTelemetry, { passive: true });

    el.previewBtn.addEventListener('click', () => {
      el.previewScroller.scrollTo({
        top: 0,
        behavior: state.smoothScroll ? 'smooth' : 'auto',
      });
    });

    el.copyCssBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildGeneratedCss());
        const dict = I18N[state.uiLang] || I18N.en;
        el.copyCssBtn.textContent = dict.copiedCssBtn;
        window.setTimeout(() => {
          const latest = I18N[state.uiLang] || I18N.en;
          el.copyCssBtn.textContent = latest.copyCssBtn;
        }, 1600);
      } catch {
        // clipboard ignored
      }
    });
  }

  function init() {
    bindEvents();
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.get(DEFAULT_SETTINGS, (stored) => {
        if (!chrome.runtime.lastError && stored) {
          state = { ...DEFAULT_SETTINGS, ...stored };
        }
        applyLanguage(state.uiLang || 'en');
        syncUiFromState();
      });
    } else {
      try {
        const raw = localStorage.getItem('btt_extension_settings');
        if (raw) {
          state = { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
        }
      } catch {
        // ignore parse error
      }
      applyLanguage(state.uiLang || 'en');
      syncUiFromState();
    }
  }

  init();
})();
