---
name: browser-extension
description: Build a Chrome/Edge/Firefox browser extension (Manifest V3) - popups, buttons, changing web pages, blocking things, shortcuts, saving settings - and load it for testing. Use when the user wants a browser extension or add-on, or to change how a website looks or works for them.
---

# Build a browser extension (Manifest V3)

## Files

```
my-extension/
  manifest.json
  popup.html, popup.js      (the window when you click the icon)
  content.js                (runs inside web pages)
  background.js             (service worker: events, alarms, menus)
  icons/icon16.png icon48.png icon128.png
```

```json
{
  "manifest_version": 3,
  "name": "My Extension",
  "version": "1.0",
  "description": "What it does in one line.",
  "action": { "default_popup": "popup.html" },
  "background": { "service_worker": "background.js" },
  "content_scripts": [{ "matches": ["https://www.example.com/*"], "js": ["content.js"] }],
  "permissions": ["storage"],
  "icons": { "16": "icons/icon16.png", "48": "icons/icon48.png", "128": "icons/icon128.png" }
}
```

## Rules

- **Ask for the fewest permissions** and only the sites needed in
  `matches` / `host_permissions`. Avoid `<all_urls>` unless the feature
  truly needs every site.
- No remote code: all JS must be in the extension (MV3 rule). No inline
  `<script>` in HTML; use separate `.js` files.
- Save settings with `chrome.storage.sync` / `local`.
- Popup, content script and background talk with
  `chrome.runtime.sendMessage`.
- Content scripts: wait for elements to exist (`MutationObserver`) because
  many sites load content late.

## Test

1. Open `chrome://extensions` (or `edge://extensions`), turn on Developer
   mode, click **Load unpacked**, pick the folder.
2. After code changes, click the reload icon on the extension card and
   refresh the page.
3. Debug: right-click popup → Inspect; page DevTools for content scripts;
   "service worker" link for background.

Firefox: mostly the same code; load it in `about:debugging`.
