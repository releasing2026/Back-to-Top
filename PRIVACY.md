# Privacy Policy — Back to Top Floating Scroll Button

**Effective Date:** November 27, 2026

## 1. Overview

**Back to Top — Floating Scroll Button** is an open-source browser extension designed solely to display a floating scroll-to-top button on webpages. We respect your privacy and are committed to transparency.

## 2. Data Collection

We **do not** collect, store, transmit, sell, or share any personal information, browsing history, webpage content, analytics, or telemetry data.

- **No remote servers**: The extension operates 100% locally inside your browser and makes zero external network requests.
- **No tracking**: No cookies, analytics SDKs, or behavioral trackers are used.

## 3. Browser Permissions & Local Storage

- **`storage` permission**: Used exclusively to save your button appearance preferences (such as colors, size, position offsets, scroll threshold, and UI language) using `chrome.storage.sync` so your settings stay consistent across your browser tabs and devices signed in to your browser profile.
- **Content script access (`<all_urls>`)**: Used strictly to render the `.back-to-top` button and read the current window scroll offset (`window.scrollY`). The extension never reads, modifies, or transmits webpage text, forms, or credentials.

## 4. Contact

If you have any questions about this Privacy Policy, please open an issue in our GitHub repository.
