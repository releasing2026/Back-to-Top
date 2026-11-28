import React, { useState } from 'react';
import { Check, Copy, Download, FolderOpen } from 'lucide-react';

interface InstallGuideProps {
  onDownloadZip: () => void;
  isDownloading: boolean;
}

export const InstallGuide: React.FC<InstallGuideProps> = ({
  onDownloadZip,
  isDownloading,
}) => {
  const [copiedUrl, setCopiedUrl] = useState<'chrome' | 'edge' | null>(null);

  const copyUrl = async (target: 'chrome' | 'edge') => {
    const url = target === 'edge' ? 'edge://extensions/' : 'chrome://extensions/';
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(target);
      window.setTimeout(() => setCopiedUrl(null), 1800);
    } catch {
      // Clipboard API fallback
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
      <div className="p-6">
        <h2 className="text-base font-semibold text-slate-900">
          如何安装到 Chrome / Microsoft Edge
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          本扩展采用 Manifest V3 标准构建，内置 <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">options.html</code> 设置页与双语语言包，解压后即可在 Chrome 与 Edge 中直接加载并打开配置。
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Step 01 */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-900">
              01. 下载并解压扩展包
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              点击下载 <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">back-to-top-extension.zip</code> 压缩包，并将其解压到一个固定文件夹（安装后请勿删除该文件夹）。
            </p>
          </div>
          <button
            type="button"
            onClick={onDownloadZip}
            disabled={isDownloading}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            {isDownloading ? '正在打包...' : '下载扩展 (.zip)'}
          </button>
        </div>

        {/* Step 02 */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-900">
              02. 打开扩展管理页并开启开发者模式
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              在地址栏输入{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                edge://extensions/
              </code>{' '}
              或{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                chrome://extensions/
              </code>{' '}
              并回车，开启「开发者模式」开关。
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => copyUrl('edge')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedUrl === 'edge' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  已复制 Edge 地址
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  复制 Edge 地址
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => copyUrl('chrome')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedUrl === 'chrome' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  已复制 Chrome 地址
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  复制 Chrome 地址
                </>
              )}
            </button>
          </div>
        </div>

        {/* Step 03 */}
        <div className="pt-6 border-t border-slate-100 space-y-2">
          <h3 className="text-sm font-semibold text-slate-900">
            03. 加载文件夹并打开设置页 (options.html)
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            点击「加载解压缩的扩展」选择解压文件夹即可生效。点击浏览器工具栏中的扩展图标，或右键扩展选择「扩展选项」，即可进入内置的 <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">options.html</code> 实时自定义页面（默认英文，支持切换中文）。
          </p>
        </div>
      </div>

      {/* Directory Manifest Overview */}
      <div className="p-6 bg-slate-50/70">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-700 mb-3">
          <FolderOpen className="w-4 h-4 text-slate-500" />
          <span>扩展包目录结构（已适配 Edge Add-ons 与 GitHub 开源规范）</span>
        </div>
        <pre className="text-xs font-mono text-slate-700 leading-6 bg-white border border-slate-200 rounded-lg p-4 overflow-x-auto">
{`back-to-top-extension/
├── _locales/
│   ├── en/messages.json     # 英文商店元数据
│   └── zh_CN/messages.json  # 中文商店元数据
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── manifest.json            # Manifest V3 清单配置
├── background.js            # 点击图标打开 options.html
├── content.js               # 滚动监听与平滑回顶逻辑
├── styles.css               # .back-to-top 悬浮按钮样式
├── options.html             # 自定义设置与实时预览页
├── options.css              # 设置页样式
└── options.js               # 设置页逻辑、双语切换与同步存储`}
        </pre>
      </div>
    </div>
  );
};
