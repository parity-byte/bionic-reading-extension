# 🧠 Bionic Reader — Your Privacy-First Browser Extension

> **Transform how you read online. Bold the beginning of every word so your eyes anchor faster and your brain reads ahead.**

**Bionic Reading** is a revolutionary text-formatting technique. It bolds the first ~40% of each word, letting your visual system lock onto these "anchors." Your brain automatically completes the rest, enabling you to breeze through dense texts noticeably faster and with far less cognitive strain.

🛡️ **100% Local & Private** — No servers. No tracking. No accounts. No external telemetry. Just you and your browser.

---

## ✨ Why You'll Love It

| | |
|---|---|
| ⚡ **Instant Toggle** | A single click in your toolbar turns the effect on or off across the web. |
| 🌐 **Universal Support** | Works perfectly on articles, PDFs (rendered as HTML), social feeds, search results, and more. |
| 🪄 **SPA-Aware (Dynamic)** | Seamlessly processes continuously loading content like ChatGPT, GitHub, X (Twitter), and infinite-scroll feeds on the fly. |
| 🛡️ **Non-Destructive** | Intelligently skips code blocks, inputs, and SVGs, ensuring websites look exactly as intended. |
| 🔒 **Privacy By Default** | The only permission it requests is `chrome.storage.local`—strictly to remember your on/off preference. |
| 🚀 **Modern Architecture** | Built on robust Manifest V3 standards. Pure Vanilla JS + CSS. Zero bloat, zero dependencies. |

---

## 📸 See It In Action

> *(Without extension → With extension)*

| Traditional Text | Bionic Text |
|---|---|
| The quick brown fox jumps over the lazy dog. | **The** **qui**ck **bro**wn **fo**x **jum**ps **ov**er **the** **la**zy **do**g. |

---

## 💻 Installation & Setup

**Perfectly Tested for Mac & PC:** Whether you are on macOS, Windows, or Linux, this extension installs natively in under 60 seconds. Absolutely no coding experience required.

### Step 1 — Download the Release

1. Navigate to the **[Releases](https://github.com/parity-byte/bionic-reading-extension/releases/latest)** page.
2. Under "Assets", click on **`bionic-reading-extension.zip`** to download it.
3. Once downloaded, **Unzip/Extract** the folder and place it somewhere accessible (e.g., your Desktop or Documents folder).

*Geeky Alternative: Developers can optionally `git clone https://github.com/parity-byte/bionic-reading-extension.git`.*

---

### Step 2 — Add It To Your Browser

Fully verified and deeply tested for any modern Chromium browser (Brave, Chrome, Edge, ARC, Opera).

1. Open your browser and navigate to the Extensions management page:
   - **Brave**: `brave://extensions`
   - **Chrome**: `chrome://extensions`
   - **Edge**: `edge://extensions`
2. Toggle on the **Developer mode** switch (usually in the top-right corner).
3. Click the **Load unpacked** button (usually in the top-left corner).
4. Select the extracted `bionic-reading-extension` folder.
5. 🎉 **Success!** The extension is now loaded and active.

> **Pro Tip 💡:** Click the puzzle-piece 🧩 icon in your browser toolbar and 'pin' the Bionic Reader icon for lightning-fast access.

---

### Step 3 — Take Control

- Click the **Bionic Reader** icon in your toolbar to reveal the popup menu.
- Use the **Enable Global Toggle** switch to turn the bionic formatting on or off.
- Your preference is instantly saved completely offline and persists across all browser restarts.

---

## 🛠 Under The Hood 

```text
Page Lifecycle Timeline:
   └─▶ content.js retrieves your saved local preference
         ├─ Enabled → Traverses textual DOM nodes seamlessly
         │              ↳ Splits words → applies precise bolding to first ~40%
         │              ↳ Wraps in optimized <span data-bionic-processed> tags
         │              ↳ Activates MutationObserver for flawless dynamic rendering
         └─ Disabled → Skips execution (Yielding absolute 0 overhead)
```

The rendering relies entirely on **CSS performance optimizations**. A single `font-weight: 700` rule is scoped beneath `body.bionic-reading-active`. Disabling it instantly drops the class, avoiding costly DOM surgery and maintaining 60fps scrolling.

---

## 📂 File Architecture

```text
bionic-reading-extension/
├── manifest.json        # Extension manifest (v3)
├── background.js        # Service worker — initializes default state safely
├── content.js           # Core DOM processor + MutationObserver
├── content.css          # Performant CSS scope for .bionic-char spans
└── popup/
    ├── popup.html       # Clean toolbar UI
    ├── popup.js         # Bidirectional toggle sync via local storage
    └── popup.css        # Popup styling
```

---

## 🔐 Permissions Transparency

| Permission | Why it's needed |
|---|---|
| `storage` | To save your on/off preference locally in your browser. |
| `host_permissions: <all_urls>` | Allows the logic engine to enhance every website you visit. |

\* *Zero network requests are made. Open DevTools → Network at any time to verify our absolute commitment to your privacy.*

---

## 🌍 Platform Compatibility

| Browser | Status |
|---|---|
| Mac / Windows / Linux | ✅ Deeply Tested |
| Chrome 88+ | ✅ Supported |
| Edge 88+ (Chromium) | ✅ Supported |
| Brave | ✅ Supported |
| ARC Browser | ✅ Supported |
| Firefox | ❌ (Utilizes separate API architecture) |

---

## 📄 License

**[MIT](LICENSE)** — Free to use, fork, modify, and distribute. Built by developers, for readers.
