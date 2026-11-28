import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  ExtensionConfig,
  generateContentJs,
  generateManifestJson,
  generateOptionsHtml,
  generateOptionsJs,
  generateStylesCss,
} from '../utils/extensionGenerator';

interface CodeInspectorProps {
  config: ExtensionConfig;
}

type FileKey = 'styles.css' | 'content.js' | 'options.html' | 'options.js' | 'manifest.json';

const FILE_META: { key: FileKey; label: string; desc: string }[] = [
  {
    key: 'styles.css',
    label: 'styles.css',
    desc: '注入页面的全局样式表，使用 CSS 变量与 .back-to-top 过渡动画',
  },
  {
    key: 'content.js',
    label: 'content.js',
    desc: '监听滚动与 chrome.storage.sync 变更，实时更新按钮样式并平滑返顶',
  },
  {
    key: 'options.html',
    label: 'options.html',
    desc: '扩展内置自定义设置与实时预览页（默认英文，支持切换中文，含 GitHub 链接）',
  },
  {
    key: 'options.js',
    label: 'options.js',
    desc: '设置页交互、EN/中文双语字典与 chrome.storage.sync 持久化脚本',
  },
  {
    key: 'manifest.json',
    label: 'manifest.json',
    desc: 'Chrome / Edge Manifest V3 清单文件，配置 storage 权限与双语 _locales',
  },
];

export const CodeInspector: React.FC<CodeInspectorProps> = ({ config }) => {
  const [activeFile, setActiveFile] = useState<FileKey>('styles.css');
  const [copiedKey, setCopiedKey] = useState<FileKey | null>(null);

  const codeMap: Record<FileKey, string> = {
    'styles.css': generateStylesCss(config),
    'content.js': generateContentJs(config),
    'options.html': generateOptionsHtml(),
    'options.js': generateOptionsJs(config),
    'manifest.json': generateManifestJson(config),
  };

  const currentMeta = FILE_META.find((f) => f.key === activeFile) ?? FILE_META[0];
  const currentCode = codeMap[activeFile];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopiedKey(activeFile);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-50 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {FILE_META.map((file) => (
            <button
              key={file.key}
              type="button"
              onClick={() => setActiveFile(file.key)}
              className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeFile === file.key
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {file.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copiedKey === activeFile ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              已复制
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              复制代码
            </>
          )}
        </button>
      </div>

      <div className="px-4 py-2.5 border-b border-slate-200 text-xs text-slate-600 bg-white flex flex-wrap items-center justify-between gap-2">
        <span>{currentMeta.desc}</span>
        <span className="font-mono text-slate-400">
          {currentCode.split('\n').length} 行
        </span>
      </div>

      <pre className="p-5 bg-slate-950 text-slate-100 text-xs leading-6 font-mono overflow-x-auto max-h-[540px]">
        <code>{currentCode}</code>
      </pre>
    </div>
  );
};
