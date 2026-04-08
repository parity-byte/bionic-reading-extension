document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('toggleBtn');
  
    // Load initial state
    chrome.storage.local.get(['bionicEnabled'], (result) => {
      // Set to true if undefined
      const isEnabled = result.bionicEnabled !== false;
      toggleBtn.checked = isEnabled;
    });
  
    // Listen for toggle changes
    toggleBtn.addEventListener('change', (e) => {
      const isEnabled = e.target.checked;
      chrome.storage.local.set({ bionicEnabled: isEnabled });
    });
});
