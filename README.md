English | [简体中文](./README.zh-CN.md)

# Back to Top — Floating Scroll Button Extension

A lightweight, zero-dependency **Chrome & Microsoft Edge (Manifest V3)** browser extension that displays a floating **Back to Top** button in the bottom-right corner whenever you scroll down any website, and smoothly scrolls back to the top in one click.

Includes an interactive **Options & Live Preview page** (`options.html`) with bilingual **English / 中文** UI switching and instant `chrome.storage.sync` synchronization across all open tabs.

## Features

- **Universal & Lightweight**: Runs cleanly on any webpage (`<all_urls>`) with passive scroll listeners throttled via `requestAnimationFrame`.
- **Cross-Site Style Isolation**: Explicit box-sizing, circular radius, and appearance resets prevent host site stylesheets from breaking the button's circular geometry.
- **Customizable Options Page (`options.html`)**:
  - Real-time interactive scroll preview (Light & Dark sample pages)
  - 4 built-in presets (*Obsidian*, *Frost*, *Cobalt*, *Graphite*) plus custom background/icon colors
  - Adjustable button diameter, bottom/right offsets, icon style, `z-index`, scroll threshold, rest opacity, and hover lift
  - Bilingual UI (**English** by default, switchable to **简体中文**)
- **Smooth & Accessible**: Uses `window.scrollTo({ top: 0, behavior: 'smooth' })` and automatically respects `prefers-reduced-motion`.
- **Privacy-First**: Requests only the `storage` permission to save your visual preferences—no analytics, no tracking, no remote requests.

## Project Structure

```text
.
├── chrome-extension/             # Ready-to-load MV3 extension package (Chrome & Edge)
│   ├── _locales/
│   │   ├── en/messages.json
│   │   └── zh_CN/messages.json
│   ├── icons/
│   │   ├── icon16.png
│   │   ├── icon48.png
│   │   └── icon128.png
│   ├── background.js             # Opens options.html when clicking the toolbar icon
│   ├── content.js                # Scroll listener & dynamic CSS variable injection
│   ├── manifest.json             # Manifest V3 configuration
│   ├── options.css               # Options page stylesheet
│   ├── options.html              # Extension customization & live preview page
│   ├── options.js                # Options state, i18n (EN/ZH), and storage sync
│   └── styles.css                # .back-to-top floating button styles
├── docs/
│   └── EDGE_ADDONS_GUIDE.md      # Microsoft Edge Add-ons submission checklist
├── src/                          # Web studio & ZIP packager (Vite + React)
├── LICENSE                       # MIT License
├── PRIVACY.md                    # Privacy Policy for Edge Add-ons / Chrome Web Store
├── README.md
└── README.zh-CN.md
```

## Quick Installation (Developer Mode)

### Microsoft Edge / Google Chrome
1. Clone or download this repository.
2. Open `edge://extensions/` (in Microsoft Edge) or `chrome://extensions/` (in Google Chrome).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the `chrome-extension/` folder.
5. Click the extension icon in your browser toolbar (or open Extension **Options**) to customize styles and test the live preview.

## Web Studio Development

If you want to run the companion web studio locally to customize and export `.zip` packages:

```bash
npm install
npm run dev
```

## License

This project is licensed under the [MIT License](./LICENSE).
