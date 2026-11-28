# Microsoft Edge Add-ons Submission Guide

This document summarizes the required assets, package checks, and Partner Center form details for publishing `chrome-extension/` to **Microsoft Edge Add-ons**.

## 1. Before You Package

1. **Verify GitHub URLs**: Confirm `https://github.com/releasing2026/Back-to-Top` is set in:
   - `chrome-extension/options.html` (header & footer links)
   - `README.md` and `README.zh-CN.md` (if referencing your live repo)
2. **Create the `.zip` Package**:
   - Zip the **contents** of `chrome-extension/` (so `manifest.json` is at the root of the `.zip`, not inside a subfolder):
   ```bash
   cd chrome-extension && zip -r ../back-to-top-edge-addon.zip .
   ```
   - Or click **Download Extension (.zip)** in the web studio, which generates a clean MV3 `.zip` with `manifest.json` at the root.

## 2. Store Listing Assets Required by Partner Center

- **Store Logo (300×300 PNG)**: Ready at `docs/store-assets/logo300.png`
- **128×128 PNG Icon**: Ready at `chrome-extension/icons/icon128.png`
- **Screenshots (1280×800 or 640×400 PNG/JPG)**:
  1. Screenshot of a webpage showing the floating button in the bottom-right corner.
  2. Screenshot of `options.html` showing customization controls and live preview.
- **Category**: `Productivity` (or `Accessibility`).
- **Search terms (5 terms)**:
  `back to top`, `scroll to top`, `return to top`, `smooth scroll`, `返回顶部`

### English Store Description

```text
Back to Top is a lightweight, privacy-focused browser extension that adds a clean floating button to the bottom-right corner of any webpage as soon as you scroll down past a configurable threshold. With a single click, it smoothly scrolls the page right back to the top while respecting your system's reduced-motion preferences.

Key Features:
- Smart Scroll Trigger: Automatically fades in when scrolling down and stays hidden when you are already at the top of the page.
- Smooth Scrolling: Effortlessly glides back to the top using native smooth scrolling without jarring jumps.
- Built-In Customization & Live Preview: Open the extension Options page to customize button size, corner offsets, colors, presets, icon style, opacity, hover lift, and scroll threshold with instant real-time preview and cross-tab sync.
- Bilingual Options UI: Supports English and Simplified Chinese.
- Lightweight, Ad-Free & Private: Zero ads, zero tracking, zero analytics, and no external network requests. Only browser storage permission is used to remember your visual preferences.

GitHub Repo: https://github.com/releasing2026/Back-to-Top
Release notes: https://github.com/releasing2026/Back-to-Top/releases
```

## 3. Permission Justification (Certification Notes)

Microsoft Edge Add-ons reviewers require clear explanations when requesting `storage` or broad host permissions (`<all_urls>`):

- **`storage`**:
  > Used strictly to persist the user's button appearance preferences (colors, diameter, offsets, scroll threshold, and Options page language) via `chrome.storage.sync`.
- **`<all_urls>` (Content Script)**:
  > Required so the user has a consistent floating Back to Top button on any long webpage they visit. The content script only reads the vertical scroll offset (`window.scrollY`) and appends a single `<button class="back-to-top">` element; it never reads page content or makes network requests.

## 4. Privacy Policy URL

Host this repository publicly on GitHub and provide the raw or blob URL to `PRIVACY.md` (e.g., `https://github.com/releasing2026/Back-to-Top/blob/main/PRIVACY.md`) in the Partner Center **Properties** step.
