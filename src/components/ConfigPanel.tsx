import React from 'react';
import { RotateCcw } from 'lucide-react';
import {
  DEFAULT_CONFIG,
  ExtensionConfig,
  IconType,
  STYLE_PRESETS,
} from '../utils/extensionGenerator';

interface ConfigPanelProps {
  config: ExtensionConfig;
  onChange: (next: ExtensionConfig) => void;
}

const ICON_OPTIONS: { id: IconType; label: string }[] = [
  { id: 'chevron', label: '尖角箭头' },
  { id: 'arrow', label: '直线箭头' },
  { id: 'top-line', label: '置顶图标' },
  { id: 'triangle', label: '三角符号' },
];

export const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, onChange }) => {
  const update = <K extends keyof ExtensionConfig>(key: K, value: ExtensionConfig[K]) => {
    onChange({ ...config, [key]: value });
  };

  const applyPreset = (presetId: string) => {
    const preset = STYLE_PRESETS.find((item) => item.id === presetId);
    if (!preset) return;
    onChange({
      ...config,
      bgColor: preset.bgColor,
      textColor: preset.textColor,
      borderColor: preset.borderColor,
      useBackdropBlur: preset.useBackdropBlur,
    });
  };

  const activePreset = STYLE_PRESETS.find(
    (p) => p.bgColor === config.bgColor && p.textColor === config.textColor
  )?.id;

  const isHexColor = (val: string) => /^#[0-9a-fA-F]{6}$/.test(val);

  return (
    <aside
      id="config-section"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">扩展参数配置</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            修改即同步右侧实时预览与扩展源码
          </p>
        </div>
        <button
          type="button"
          onClick={() => onChange(DEFAULT_CONFIG)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          title="恢复默认参考 CSS 参数"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          恢复默认
        </button>
      </div>

      <div className="divide-y divide-slate-100">
        {/* 1. 插件基础与图标 */}
        <section className="p-5 space-y-4">
          <div>
            <label
              htmlFor="ext-name-input"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              扩展程序名称
            </label>
            <input
              id="ext-name-input"
              type="text"
              value={config.extensionName}
              onChange={(e) => update('extensionName', e.target.value)}
              placeholder="返回顶部悬浮按钮"
              className="w-full px-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-700 mb-1.5">
              按钮图标样式
            </span>
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg">
              {ICON_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => update('iconType', opt.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    config.iconType === opt.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 2. 主题预设与颜色 */}
        <section className="p-5 space-y-4">
          <div>
            <span className="block text-xs font-medium text-slate-700 mb-2">
              配色方案
            </span>
            <div className="grid grid-cols-2 gap-2">
              {STYLE_PRESETS.map((preset) => {
                const isSelected = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset.id)}
                    className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/50 text-blue-700'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0"
                      style={{ backgroundColor: preset.bgColor }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="bg-color-text"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                背景色
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="color"
                  aria-label="选择背景颜色"
                  value={isHexColor(config.bgColor) ? config.bgColor : '#0f172a'}
                  onChange={(e) => update('bgColor', e.target.value)}
                  className="w-8 h-8 p-0.5 rounded-md border border-slate-200 bg-white cursor-pointer shrink-0"
                />
                <input
                  id="bg-color-text"
                  type="text"
                  value={config.bgColor}
                  onChange={(e) => update('bgColor', e.target.value)}
                  className="w-full min-w-0 px-2 py-1.5 text-xs font-mono text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="fg-color-text"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                图标颜色
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="color"
                  aria-label="选择图标颜色"
                  value={isHexColor(config.textColor) ? config.textColor : '#ffffff'}
                  onChange={(e) => update('textColor', e.target.value)}
                  className="w-8 h-8 p-0.5 rounded-md border border-slate-200 bg-white cursor-pointer shrink-0"
                />
                <input
                  id="fg-color-text"
                  type="text"
                  value={config.textColor}
                  onChange={(e) => update('textColor', e.target.value)}
                  className="w-full min-w-0 px-2 py-1.5 text-xs font-mono text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>
          </div>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="text-xs font-medium text-slate-700">
              启用背景毛玻璃模糊 (backdrop-filter)
            </span>
            <input
              type="checkbox"
              checked={config.useBackdropBlur}
              onChange={(e) => update('useBackdropBlur', e.target.checked)}
              className="w-4 h-4 accent-blue-600 rounded cursor-pointer"
            />
          </label>
        </section>

        {/* 3. 尺寸与位置 */}
        <section className="p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-700">按钮直径</span>
            <span className="text-xs font-mono tabular-nums text-slate-600">
              {config.size} px
            </span>
          </div>
          <input
            type="range"
            min={36}
            max={60}
            step={2}
            value={config.size}
            onChange={(e) => update('size', Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="bottom-offset" className="text-xs font-medium text-slate-700">
                  底部距离
                </label>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {config.bottomOffset}px
                </span>
              </div>
              <input
                id="bottom-offset"
                type="range"
                min={12}
                max={64}
                step={2}
                value={config.bottomOffset}
                onChange={(e) => update('bottomOffset', Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="right-offset" className="text-xs font-medium text-slate-700">
                  右侧距离
                </label>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {config.rightOffset}px
                </span>
              </div>
              <input
                id="right-offset"
                type="range"
                min={12}
                max={64}
                step={2}
                value={config.rightOffset}
                onChange={(e) => update('rightOffset', Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <label htmlFor="font-size-input" className="block text-xs font-medium text-slate-700 mb-1">
                图标字号 (px)
              </label>
              <input
                id="font-size-input"
                type="number"
                min={14}
                max={32}
                value={config.fontSize}
                onChange={(e) => update('fontSize', Math.max(12, Number(e.target.value) || 20))}
                className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
              />
            </div>
            <div>
              <label htmlFor="z-index-input" className="block text-xs font-medium text-slate-700 mb-1">
                层级 (z-index)
              </label>
              <input
                id="z-index-input"
                type="number"
                min={10}
                max={2147483647}
                value={config.zIndex}
                onChange={(e) => update('zIndex', Math.max(1, Number(e.target.value) || 1040))}
                className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        </section>

        {/* 4. 触发与过渡行为 */}
        <section className="p-5 space-y-3.5">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="scroll-threshold" className="text-xs font-medium text-slate-700">
                滚动显示阈值
              </label>
              <span className="text-xs font-mono tabular-nums text-slate-600">
                {config.scrollThreshold} px
              </span>
            </div>
            <input
              id="scroll-threshold"
              type="range"
              min={60}
              max={600}
              step={20}
              value={config.scrollThreshold}
              onChange={(e) => update('scrollThreshold', Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="rest-opacity" className="text-xs font-medium text-slate-700">
                  显示透明度
                </label>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {config.restOpacity.toFixed(2)}
                </span>
              </div>
              <input
                id="rest-opacity"
                type="range"
                min={0.4}
                max={1}
                step={0.05}
                value={config.restOpacity}
                onChange={(e) => update('restOpacity', Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="hover-lift" className="text-xs font-medium text-slate-700">
                  悬停上移
                </label>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  -{config.hoverLift}px
                </span>
              </div>
              <input
                id="hover-lift"
                type="range"
                min={0}
                max={10}
                step={1}
                value={config.hoverLift}
                onChange={(e) => update('hoverLift', Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>
          </div>

          <label className="flex items-center justify-between gap-3 pt-1 cursor-pointer">
            <span className="text-xs font-medium text-slate-700">
              点击平滑滚动至顶部 (behavior: smooth)
            </span>
            <input
              type="checkbox"
              checked={config.smoothScroll}
              onChange={(e) => update('smoothScroll', e.target.checked)}
              className="w-4 h-4 accent-blue-600 rounded cursor-pointer"
            />
          </label>
        </section>
      </div>
    </aside>
  );
};
