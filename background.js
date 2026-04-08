// background.js
chrome.runtime.onInstalled.addListener(() => {
  // Set default state to ON upon installation
  chrome.storage.local.set({ bionicEnabled: true });
});
