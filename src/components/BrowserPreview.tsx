import React, { useRef, useState, useEffect } from 'react';
import { ArrowDown, ArrowUp, ChevronUp, ArrowUpToLine, Lock } from 'lucide-react';
import { ExtensionConfig, IconType } from '../utils/extensionGenerator';

interface BrowserPreviewProps {
  config: ExtensionConfig;
}

type SiteTheme = 'docs' | 'dark-blog' | 'editorial';

const SITE_OPTIONS: { id: SiteTheme; label: string; url: string }[] = [
  { id: 'docs', label: '浅色技术文档', url: 'https://developer.chrome.com/docs/extensions/mv3' },
  { id: 'dark-blog', label: '深色工程博客', url: 'https://engineering.example.dev/scroll-performance' },
  { id: 'editorial', label: '长文阅读网页', url: 'https://journal.example.org/typography-and-reading' },
];

function PreviewButtonIcon({ iconType }: { iconType: IconType }) {
  switch (iconType) {
    case 'chevron':
      return <ChevronUp className="w-[1em] h-[1em]" strokeWidth={2.25} />;
    case 'arrow':
      return <ArrowUp className="w-[1em] h-[1em]" strokeWidth={2.25} />;
    case 'top-line':
      return <ArrowUpToLine className="w-[1em] h-[1em]" strokeWidth={2.25} />;
    case 'triangle':
      return <span className="leading-none text-[0.78em]">▲</span>;
  }
}

export const BrowserPreview: React.FC<BrowserPreviewProps> = ({ config }) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [siteTheme, setSiteTheme] = useState<SiteTheme>('docs');
  const [isHovered, setIsHovered] = useState(false);

  const isVisible = scrollTop > config.scrollThreshold;
  const activeSite = SITE_OPTIONS.find((s) => s.id === siteTheme) ?? SITE_OPTIONS[0];

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setScrollTop(el.scrollTop);
  }, [siteTheme]);

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    setScrollTop(Math.round(scrollContainerRef.current.scrollTop));
  };

  const handleScrollToTop = () => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollTo({
      top: 0,
      behavior: config.smoothScroll ? 'smooth' : 'auto',
    });
  };

  const handleScrollToBottom = () => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollTo({
      top: scrollContainerRef.current.scrollHeight,
      behavior: 'smooth',
    });
  };

  const isDark = siteTheme === 'dark-blog';

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Simulated Chrome Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-100/80 border-b border-slate-200">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-600 min-w-0 flex-1 max-w-md">
            <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate font-mono text-[11px]">{activeSite.url}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 p-0.5 bg-slate-200/70 rounded-lg">
            {SITE_OPTIONS.map((site) => (
              <button
                key={site.id}
                type="button"
                onClick={() => setSiteTheme(site.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  siteTheme === site.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {site.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleScrollToBottom}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowDown className="w-3.5 h-3.5" />
            滚至底部测试
          </button>
        </div>
      </div>

      {/* Live Scroll Telemetry Strip */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <span>模拟页面滚动高度:</span>
          <span className="font-mono font-medium tabular-nums text-slate-900">
            {scrollTop} px
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>触发阈值:</span>
          <span className="font-mono tabular-nums text-slate-700">
            {config.scrollThreshold} px
          </span>
        </div>
        <div className="font-medium">
          按钮状态:{' '}
          <span className={isVisible ? 'text-blue-600' : 'text-slate-500'}>
            {isVisible ? '已显示 (.show)' : '隐藏中 (opacity: 0)'}
          </span>
        </div>
      </div>

      {/* Simulated Webpage Viewport + Fixed Floating Button Overlay */}
      <div className="relative">
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className={`h-[560px] overflow-y-auto px-6 sm:px-12 py-10 transition-colors duration-200 ${
            isDark
              ? 'bg-slate-950 text-slate-200'
              : siteTheme === 'editorial'
                ? 'bg-stone-50 text-stone-800'
                : 'bg-white text-slate-800'
          }`}
        >
          <article className="max-w-2xl mx-auto space-y-6">
            <div
              className={`text-xs font-medium ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              <span>Chrome 扩展行为沙盒</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>向下滚动超过 {config.scrollThreshold}px 查看右下角按钮</span>
            </div>

            <h1
              className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {siteTheme === 'docs' && 'Manifest V3 内容脚本注入与滚动交互指南'}
              {siteTheme === 'dark-blog' && '构建零抖动的跨站悬浮交互组件'}
              {siteTheme === 'editorial' && '长文档阅读体验中的快速回溯机制'}
            </h1>

            <p className={`text-sm leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              请在此模拟网页区域中向下滚动鼠标滚轮，或点击上方「滚至底部测试」按钮。当滚动距离超过
              <span className="font-mono tabular-nums mx-1">{config.scrollThreshold}px</span>
              时，浏览器右下角将依据您配置的 CSS 规则渐显返回顶部按钮；点击按钮后，页面将平滑回到顶部。
            </p>

            <div
              className={`p-5 rounded-xl border text-sm leading-relaxed ${
                isDark
                  ? 'bg-slate-900 border-slate-800 text-slate-300'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <div className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                关键工程处理
              </div>
              <ul className="space-y-2 list-disc list-inside">
                <li>
                  使用 <code className="font-mono text-xs">passive: true</code> 监听滚动事件，并配合{' '}
                  <code className="font-mono text-xs">requestAnimationFrame</code> 节流，避免拖慢宿主网站帧率。
                </li>
                <li>
                  为按钮显式声明 <code className="font-mono text-xs">box-sizing</code>、圆角、边距与{' '}
                  <code className="font-mono text-xs">appearance: none</code>，防止第三方网站的全局 reset 破坏圆形外观。
                </li>
                <li>
                  自动尊重系统 <code className="font-mono text-xs">prefers-reduced-motion</code> 无障碍设置。
                </li>
              </ul>
            </div>

            <section className="space-y-3 pt-2">
              <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                01. 滚动监听与节流实现
              </h2>
              <p className={`text-sm leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                在现代网页中，部分站点将滚动容器挂载在 <code className="font-mono text-xs">document.documentElement</code>，也有传统页面依赖 <code className="font-mono text-xs">document.body</code>。扩展程序同时兼容 <code className="font-mono text-xs">window.scrollY</code> 与两者属性读取，保证在各类博客、论坛、后台管理系统中都能准确触发。
              </p>
              <pre
                className={`p-4 rounded-lg text-xs font-mono overflow-x-auto border ${
                  isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-300'
                    : 'bg-slate-900 border-slate-800 text-slate-100'
                }`}
              >
{`const getScrollTop = () =>
  window.scrollY ||
  document.documentElement.scrollTop ||
  (document.body ? document.body.scrollTop : 0) ||
  0;`}
              </pre>
            </section>

            <section className="space-y-3 pt-2">
              <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                02. 样式隔离与跨站对比度
              </h2>
              <p className={`text-sm leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                您可以切换上方的「浅色技术文档」「深色工程博客」「长文阅读网页」三个示例页面，检查悬浮按钮在不同底色网页下的清晰度与对比度。如果希望按钮在黑白网站上都足够醒目，建议保留微弱边框与柔和阴影。
              </p>
              <p className={`text-sm leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                参考样式中的 <code className="font-mono text-xs">z-index: {config.zIndex}</code> 能够让按钮覆盖绝大多数常规页眉与正文卡片，同时又不会遮挡浏览器原生全屏弹窗或高优先级模态对话框。
              </p>
            </section>

            <section className="space-y-3 pt-2">
              <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                03. 过渡曲线与悬停反馈
              </h2>
              <p className={`text-sm leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                默认状态下按钮保持 <code className="font-mono text-xs">opacity: {config.restOpacity}</code>，既能让用户一眼识别，又不会过分抢占阅读视线。当鼠标悬停在按钮上方时，透明度过渡至 <code className="font-mono text-xs">1.0</code> 并向上轻盈抬升 <code className="font-mono text-xs">{config.hoverLift}px</code>。
              </p>
              <div className="overflow-x-auto pt-2">
                <table
                  className={`w-full text-left text-xs border-collapse border ${
                    isDark ? 'border-slate-800' : 'border-slate-200'
                  }`}
                >
                  <thead>
                    <tr className={isDark ? 'bg-slate-900' : 'bg-slate-50'}>
                      <th className="py-2.5 px-3 font-medium border-b border-inherit">CSS 属性</th>
                      <th className="py-2.5 px-3 font-medium border-b border-inherit text-right">当前配置值</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono tabular-nums">
                    <tr className="border-b border-inherit">
                      <td className="py-2 px-3">bottom / right</td>
                      <td className="py-2 px-3 text-right">{config.bottomOffset}px / {config.rightOffset}px</td>
                    </tr>
                    <tr className="border-b border-inherit">
                      <td className="py-2 px-3">width / height</td>
                      <td className="py-2 px-3 text-right">{config.size}px / {config.size}px</td>
                    </tr>
                    <tr className="border-b border-inherit">
                      <td className="py-2 px-3">opacity (.show / :hover)</td>
                      <td className="py-2 px-3 text-right">{config.restOpacity} / 1.00</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3">hover transform</td>
                      <td className="py-2 px-3 text-right">translateY(-{config.hoverLift}px)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-3 pt-2 pb-12">
              <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                04. 到达页面底部 — 测试返回顶部
              </h2>
              <p className={`text-sm leading-7 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                现在您已经滚动到模拟页面的底部区域。请将鼠标移动到右下角的圆形悬浮按钮上观察悬停上移效果，然后点击它，体验平滑返回页面最顶部的交互。
              </p>
            </section>
          </article>
        </div>

        {/* Live Simulated Extension Button anchored to bottom-right of viewport */}
        <button
          type="button"
          onClick={handleScrollToTop}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label="返回顶部"
          title="返回顶部"
          style={{
            position: 'absolute',
            bottom: `${config.bottomOffset}px`,
            right: `${config.rightOffset}px`,
            width: `${config.size}px`,
            height: `${config.size}px`,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: `${config.fontSize}px`,
            zIndex: 20,
            opacity: isVisible ? (isHovered ? 1 : config.restOpacity) : 0,
            visibility: isVisible ? 'visible' : 'hidden',
            transform: isVisible && isHovered ? `translateY(-${config.hoverLift}px)` : 'translateY(0)',
            transition: 'opacity 0.3s ease, visibility 0.3s ease, transform 0.2s ease',
            backgroundColor: config.bgColor,
            color: config.textColor,
            border: `1px solid ${config.borderColor}`,
            boxShadow: '0 8px 24px rgba(15, 23, 42, 0.18)',
            backdropFilter: config.useBackdropBlur ? 'blur(8px)' : 'none',
            WebkitBackdropFilter: config.useBackdropBlur ? 'blur(8px)' : 'none',
            cursor: 'pointer',
          }}
        >
          <PreviewButtonIcon iconType={config.iconType} />
        </button>
      </div>
    </div>
  );
};
