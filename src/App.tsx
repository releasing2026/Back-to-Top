/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, Download } from 'lucide-react';
import { BrowserPreview } from './components/BrowserPreview';
import { CodeInspector } from './components/CodeInspector';
import { ConfigPanel } from './components/ConfigPanel';
import { InstallGuide } from './components/InstallGuide';
import {
  buildExtensionZip,
  DEFAULT_CONFIG,
  ExtensionConfig,
} from './utils/extensionGenerator';

type StageTab = 'preview' | 'code' | 'install';

export default function App() {
  const [config, setConfig] = useState<ExtensionConfig>(DEFAULT_CONFIG);
  const [activeTab, setActiveTab] = useState<StageTab>('preview');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const handleDownloadZip = async () => {
    setIsDownloading(true);
    setDownloadError(null);
    try {
      const blob = await buildExtensionZip(config);
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'back-to-top-extension.zip';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setDownloadSuccess(true);
      window.setTimeout(() => setDownloadSuccess(false), 2400);
    } catch (err) {
      setDownloadError(err instanceof Error ? err.message : '打包下载失败，请重试');
    } finally {
      setIsDownloading(false);
    }
  };

  const scrollToConfig = () => {
    const el = document.getElementById('config-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Navigation Bar: 3-zone contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('preview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            BackToTop Studio
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => setActiveTab('preview')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'preview' ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-blue-600' : ''
              }`}
            >
              实时预览
            </button>
            <button
              type="button"
              onClick={scrollToConfig}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              样式定制
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('code')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'code' ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-blue-600' : ''
              }`}
            >
              扩展源码
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('install')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'install' ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-blue-600' : ''
              }`}
            >
              安装指南
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={isDownloading}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {downloadSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  已导出扩展包
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  {isDownloading ? '正在打包...' : '下载扩展 (.zip)'}
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-[1440px] w-full mx-auto px-6 py-7 space-y-6">
        {/* Clean Editorial Intro Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>Chrome 扩展程序生成器</span>
              <span aria-hidden="true">·</span>
              <span>Manifest V3</span>
              <span aria-hidden="true">·</span>
              <span>全站通用平滑返顶</span>
            </div>
            <h1
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              右下角返回顶部悬浮按钮扩展
            </h1>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-600 font-mono tabular-nums shrink-0">
            <span>直径 {config.size}px</span>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span>边距 {config.bottomOffset}×{config.rightOffset}px</span>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span>z-index {config.zIndex}</span>
          </div>
        </div>

        {downloadError && (
          <div
            role="alert"
            className="px-4 py-3 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg"
          >
            {downloadError}
          </div>
        )}

        {/* Two-Column Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-6 items-start">
          <ConfigPanel config={config} onChange={setConfig} />

          <section className="space-y-4 min-w-0">
            {/* Stage Segmented Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveTab('preview')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'preview'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  实时网页预览
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('code')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'code'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  扩展源码查看
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('install')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'install'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Chrome 安装步骤
                </button>
              </div>

              <span className="text-xs text-slate-500">
                完全基于参考 <code className="font-mono text-slate-700">.back-to-top</code> 样式构建
              </span>
            </div>

            {activeTab === 'preview' && <BrowserPreview config={config} />}
            {activeTab === 'code' && <CodeInspector config={config} />}
            {activeTab === 'install' && (
              <InstallGuide
                onDownloadZip={handleDownloadZip}
                isDownloading={isDownloading}
              />
            )}
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1440px] mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>BackToTop Studio · 轻量级 Chrome 返回顶部扩展工具</span>
          <span>本地纯前端打包，不上传任何配置数据</span>
        </div>
      </footer>
    </div>
  );
}
