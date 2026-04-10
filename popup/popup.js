document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('toggleBtn');
    const weightSlider = document.getElementById('weightSlider');
    const weightDisplay = document.getElementById('weightDisplay');
    const opacitySlider = document.getElementById('opacitySlider');
    const opacityDisplay = document.getElementById('opacityDisplay');
  
    // Load initial state
    chrome.storage.local.get(['bionicEnabled', 'bionicWeight', 'bionicOpacity'], (result) => {
      // Toggle
      const isEnabled = result.bionicEnabled !== false;
      toggleBtn.checked = isEnabled;

      // Weight
      const weight = result.bionicWeight || "600";
      weightSlider.value = weight;
      weightDisplay.textContent = weight;

      // Opacity
      const opacity = result.bionicOpacity || "0.9";
      opacitySlider.value = opacity;
      opacityDisplay.textContent = Math.round(opacity * 100) + '%';
    });
  
    // Listen for toggle changes
    toggleBtn.addEventListener('change', (e) => {
      chrome.storage.local.set({ bionicEnabled: e.target.checked });
    });

    // Listen for Weight Slider changes
    weightSlider.addEventListener('input', (e) => {
      const val = e.target.value;
      weightDisplay.textContent = val;
      chrome.storage.local.set({ bionicWeight: val });
    });

    // Listen for Opacity Slider changes
    opacitySlider.addEventListener('input', (e) => {
      const val = e.target.value;
      opacityDisplay.textContent = Math.round(val * 100) + '%';
      chrome.storage.local.set({ bionicOpacity: val });
    });
});
