# Microsoft Edge Add-ons Submission Guide

This document summarizes the required assets, package checks, and Partner Center form details for publishing `chrome-extension/` to **Microsoft Edge Add-ons**.

## 1. Before You Package

1. **Update GitHub URLs**: Replace `https://github.com/your-username/back-to-top-extension` in:
   - `chrome-extension/options.html` (header & footer links)
   - `README.md` and `README.zh-CN.md` (if referencing your live repo)
2. **Create the `.zip` Package**:
   - Zip the **contents** of `chrome-extension/` (so `manifest.json` is at the root of the `.zip`, not inside a subfolder):
   ```bash
   cd chrome-extension && zip -r ../back-to-top-edge-addon.zip .
   ```
   - Or click **Download Extension (.zip)** in the web studio, which generates a clean MV3 `.zip` with `manifest.json` at the root.

## 2. Store Listing Assets Required by Partner Center

- **Store Logo (300×300 PNG)** and **128×128 PNG** (`chrome-extension/icons/icon128.png` is included; export a 300×300 version when uploading in Partner Center).
- **Screenshots (1280×800 or 640×400 PNG/JPG)**:
  1. Screenshot of a webpage showing the floating button in the bottom-right corner.
  2. Screenshot of `options.html` showing customization controls and live preview.
- **Category**: `Productivity` (or `Accessibility`).

## 3. Permission Justification (Certification Notes)

Microsoft Edge Add-ons reviewers require clear explanations when requesting `storage` or broad host permissions (`<all_urls>`):

- **`storage`**:
  > Used strictly to persist the user's button appearance preferences (colors, diameter, offsets, scroll threshold, and Options page language) via `chrome.storage.sync`.
- **`<all_urls>` (Content Script)**:
  > Required so the user has a consistent floating Back to Top button on any long webpage they visit. The content script only reads the vertical scroll offset (`window.scrollY`) and appends a single `<button class="back-to-top">` element; it never reads page content or makes network requests.

## 4. Privacy Policy URL

Host this repository publicly on GitHub and provide the raw or blob URL to `PRIVACY.md` (e.g., `https://github.com/your-username/back-to-top-extension/blob/main/PRIVACY.md`) in the Partner Center **Properties** step.
