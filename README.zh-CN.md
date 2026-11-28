[English](./README.md) | 简体中文

# Back to Top — 返回顶部悬浮按钮扩展程序

一个轻量级、零依赖的 **Chrome 与 Microsoft Edge（Manifest V3）** 浏览器扩展程序。在任意网站向下滚动时，于右下角显示简洁优雅的返回顶部悬浮按钮，点击即可平滑滚动回到页面最上方。

扩展内置**自定义设置与实时预览页面（`options.html`）**，支持**英文 / 简体中文**界面切换，并通过 `chrome.storage.sync` 将外观修改实时同步到所有已打开的网页标签。

## 核心特性

- **轻量且全站通用**：通过 `<all_urls>` 注入内容脚本，采用 `passive: true` 被动监听与 `requestAnimationFrame` 节流，保障页面滚动流畅无卡顿。
- **跨站防样式污染**：显式声明 `box-sizing`、圆形圆角与 `appearance: none` 重置，防止第三方网站的全局 CSS 破坏按钮形状与对齐。
- **内置可视化设置页（`options.html`）**：
  - 实时交互预览沙盒（支持切换浅色 / 深色模拟网页）
  - 内置 4 套配色预设（深邃墨黑、磨砂极简、钴蓝高亮、经典炭灰）及自定义颜色选择器
  - 支持调节按钮直径、底部/右侧边距、图标样式、`z-index`、触发阈值、常态透明度、悬停上移高度与毛玻璃效果
  - 默认英文界面，支持一键切换 **简体中文**
- **平滑滚动与无障碍支持**：采用 `window.scrollTo({ top: 0, behavior: 'smooth' })`，并自动尊重系统的 `prefers-reduced-motion` 设置。
- **隐私安全**：仅申请 `storage` 权限用于保存个人样式配置，无任何统计埋点、数据上传或第三方网络请求。

## 目录结构

```text
.
├── chrome-extension/             # 可直接加载或打包上传至 Edge / Chrome 商店的 MV3 目录
│   ├── _locales/
│   │   ├── en/messages.json
│   │   └── zh_CN/messages.json
│   ├── icons/
│   │   ├── icon16.png
│   │   ├── icon48.png
│   │   └── icon128.png
│   ├── background.js             # 点击工具栏图标时打开设置页 options.html
│   ├── content.js                # 滚动监听与动态 CSS 变量应用
│   ├── manifest.json             # Manifest V3 清单文件
│   ├── options.css               # 设置页样式
│   ├── options.html              # 样式定制与实时预览设置页
│   ├── options.js                # 设置页逻辑、中英切换与存储同步
│   └── styles.css                # .back-to-top 悬浮按钮核心样式
├── docs/
│   └── EDGE_ADDONS_GUIDE.md      # Microsoft Edge Add-ons 商店提交流程与清单指南
├── src/                          # 在线定制与 .zip 打包工作台（Vite + React）
├── LICENSE                       # MIT 开源协议
├── PRIVACY.md                    # 商店审核所需的隐私政策模板
├── README.md
└── README.zh-CN.md
```

## 本地安装方式（开发者模式）

### Microsoft Edge / Google Chrome
1. 克隆或下载本仓库。
2. 在浏览器地址栏打开 `edge://extensions/`（Edge）或 `chrome://extensions/`（Chrome）。
3. 开启页面中的 **开发者模式**。
4. 点击 **加载解压缩的扩展（Load unpacked）**，选择项目中的 `chrome-extension/` 文件夹。
5. 点击浏览器工具栏上的扩展图标即可打开 `options.html` 设置与预览页面。

## 本地运行工作台（可选）

如需启动在线可视化打包工作台：

```bash
npm install
npm run dev
```

## 开源协议

本项目基于 [MIT License](./LICENSE) 开源。
