# Bionic Reader — Privacy-First Browser Extension

> **Bold the beginning of every word so your eyes anchor faster and your brain reads ahead.**

Bionic Reading is a text-formatting technique that bolds the first ~40 % of each word. Your visual system locks onto those bold anchors and your brain auto-completes the rest, letting you move through text noticeably quicker with less effort.

This extension is **100 % local** — no servers, no telemetry, no accounts, no external requests of any kind.

---

## Features

| | |
|---|---|
| **Instant toggle** | One click in the toolbar popup turns the effect on or off globally |
| **Works everywhere** | Activates on any website — articles, docs, social feeds, search results |
| **SPA-aware** | Uses a `MutationObserver` so dynamically loaded content (ChatGPT responses, GitHub feeds, infinite-scroll feeds) is processed as it appears |
| **Non-destructive** | Skips `<code>`, `<pre>`, `<textarea>`, `<input>`, and SVG — elements where reformatting would cause harm |
| **Privacy-first** | The only permission used at runtime is `chrome.storage.local` to remember your on/off preference |
| **Manifest V3** | Built on the latest Chrome extension platform |
| **Zero dependencies** | Pure vanilla JS + CSS — no build step, no npm, no bundler |

---

## Screenshots

> *(Without extension → With extension)*

| Normal text | Bionic text |
|---|---|
| The quick brown fox jumps over the lazy dog. | **The** **qui**ck **bro**wn **fo**x **jum**ps **ov**er **the** **la**zy **do**g. |

---

## Installation

The extension is not yet on the Chrome Web Store, so you load it directly from the source folder in about 30 seconds.

### Step 1 — Download the source

**Option A — Clone with Git**
```bash
git clone https://github.com/parity-byte/bionic-reading-extension.git
```

**Option B — Download ZIP**

1. Click the green **Code** button at the top of this page
2. Choose **Download ZIP**
3. Extract the ZIP to a folder you can find easily (e.g. `Desktop/bionic-reading-extension`)

---

### Step 2 — Load into Chrome (or any Chromium browser)

1. Open your browser and go to **`chrome://extensions`**
   *(Edge: `edge://extensions` · Brave: `brave://extensions`)*
2. Flip the **Developer mode** toggle in the top-right corner to **ON**
3. Click **Load unpacked**
4. Select the **`bionic-reading-extension`** folder you downloaded/cloned
5. The extension icon appears in the toolbar — you're done ✓

> **Tip:** Pin the extension for quick access — click the puzzle-piece icon → pin "Bionic Reader".

---

### Step 3 — Use it

- Click the **Bionic Reader** icon in your toolbar to open the popup
- Use the **Enable Global Toggle** switch to turn the effect on or off
- Your preference is saved automatically and persists across browser restarts

---

## How It Works

```
Page loads
   └─▶ content.js reads chrome.storage.local for saved preference
         ├─ Enabled → walks every text node in the DOM
         │              splits each word → bolds first ~40 %
         │              wraps in <span data-bionic-processed>
         │              starts MutationObserver for dynamic content
         └─ Disabled → does nothing (zero overhead)
```

The bolding itself is pure CSS — a single `font-weight: 700` rule scoped under `body.bionic-reading-active`. Disabling removes that class; no DOM surgery is needed to undo the visual effect.

---

## File Structure

```
bionic-reading-extension/
├── manifest.json        # Extension manifest (v3)
├── background.js        # Service worker — sets default state on install
├── content.js           # DOM processor + MutationObserver
├── content.css          # Scoped bold rule for .bionic-char spans
└── popup/
    ├── popup.html       # Toolbar popup UI
    ├── popup.js         # Toggle state ↔ chrome.storage.local
    └── popup.css        # Popup styles
```

---

## Permissions

| Permission | Why it's needed |
|---|---|
| `storage` | Saves your on/off preference locally in the browser |
| `host_permissions: <all_urls>` | Allows the content script to run on every website you visit |

No network requests are ever made. You can verify this yourself by opening DevTools → Network while the extension is active.

---

## Browser Compatibility

| Browser | Supported |
|---|---|
| Chrome 88 + | ✅ |
| Edge 88 + (Chromium) | ✅ |
| Brave | ✅ |
| Opera | ✅ |
| Firefox | ❌ (uses a different extension API) |

---

## License

[MIT](LICENSE) — free to use, modify, and distribute.
