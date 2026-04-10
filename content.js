let isEnabled = false;

// Ignore structural or input elements
const IGNORE_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'CODE', 'PRE', 'SVG', 'MATH']);

chrome.storage.local.get(['bionicEnabled', 'bionicWeight', 'bionicOpacity'], (result) => {
  if (result.bionicWeight) {
    document.documentElement.style.setProperty('--bionic-weight', result.bionicWeight);
  }
  if (result.bionicOpacity) {
    document.documentElement.style.setProperty('--bionic-opacity', result.bionicOpacity);
  }

  if (result.bionicEnabled !== false) {
    isEnabled = true;
    enableBionic();
  }
});

chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'local') {
    if (changes.bionicWeight) {
      document.documentElement.style.setProperty('--bionic-weight', changes.bionicWeight.newValue);
    }
    if (changes.bionicOpacity) {
      document.documentElement.style.setProperty('--bionic-opacity', changes.bionicOpacity.newValue);
    }

    if (changes.bionicEnabled !== undefined) {
      isEnabled = changes.bionicEnabled.newValue;
      if (isEnabled) {
        enableBionic();
      } else {
        disableBionic();
      }
    }
  }
});

function enableBionic() {
  document.body.classList.add('bionic-reading-active');
  processDOM(document.body);
  startObserver();
}

function disableBionic() {
  document.body.classList.remove('bionic-reading-active');
  stopObserver();
}

/** Subtle fixation: ~1–3 letters (not ~40% of the word), closer to typical Bionic Reading. */
function boldLengthForWord(len) {
  if (len <= 1) return len;
  if (len === 2) return 1;
  if (len <= 4) return 2;
  if (len <= 6) return 2;
  return Math.min(3, Math.ceil(len * 0.35));
}

function processDOM(rootNode) {
  const walker = document.createTreeWalker(
    rootNode,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: function(node) {
        let parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (IGNORE_TAGS.has(parent.tagName.toUpperCase())) return NodeFilter.FILTER_REJECT;
        
        // Prevent re-processing nodes
        if (parent.closest('[data-bionic-processed]')) return NodeFilter.FILTER_REJECT;
        
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;

        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );

  const nodesToProcess = [];
  let currentNode;
  while ((currentNode = walker.nextNode())) {
    nodesToProcess.push(currentNode);
  }

  nodesToProcess.forEach(node => {
     bionifyTextNode(node);
  });
}

function bionifyTextNode(textNode) {
  const words = textNode.nodeValue.split(/(\s+)/);
  const fragment = document.createDocumentFragment();
  let hasTransformed = false;

  words.forEach(word => {
    if (word.trim().length === 0) {
      fragment.appendChild(document.createTextNode(word));
      return;
    }

    const boldLength = boldLengthForWord(word.length);
    if (boldLength > 0 && word.length > 1) {
      hasTransformed = true;
      const bPart = word.substring(0, boldLength);
      const rest = word.substring(boldLength);

      const span = document.createElement('span');
      span.className = 'bionic-char';
      span.textContent = bPart;

      fragment.appendChild(span);
      if (rest.length > 0) {
        const restSpan = document.createElement('span');
        restSpan.className = 'bionic-rest';
        restSpan.textContent = rest;
        fragment.appendChild(restSpan);
      }
    } else {
      if (word.length === 1 && word.match(/[a-zA-Z]/)) {
          hasTransformed = true;
          const span = document.createElement('span');
          span.className = 'bionic-char';
          span.textContent = word;
          fragment.appendChild(span);
      } else {
          fragment.appendChild(document.createTextNode(word));
      }
    }
  });

  if (hasTransformed && textNode.parentNode) {
    const wrapperSpan = document.createElement('span');
    wrapperSpan.setAttribute('data-bionic-processed', 'true');
    wrapperSpan.appendChild(fragment);
    textNode.parentNode.replaceChild(wrapperSpan, textNode);
  }
}

// Global observer for dynamic SPAs (ChatGPT, GitHub, etc.)
let observer = null;
function startObserver() {
  if (observer) return;
  observer = new MutationObserver((mutations) => {
    for (let mutation of mutations) {
      if (mutation.type === 'childList') {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            // New blocks added (like a ChatGPT response bubble)
            processDOM(node);
          } else if (node.nodeType === Node.TEXT_NODE) {
             let parent = node.parentElement;
             if (parent && !IGNORE_TAGS.has(parent.tagName.toUpperCase()) && !parent.closest('[data-bionic-processed]')) {
                if (node.nodeValue && node.nodeValue.trim().length > 0) {
                   bionifyTextNode(node);
                }
             }
          }
        });
      }
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
}

function stopObserver() {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
}
