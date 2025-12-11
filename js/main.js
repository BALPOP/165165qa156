'use strict';

// Detect when DevTools (F12) is opened
(function() {
  let devtoolsOpen = false;
  const threshold = 160;
  
  const checkDevTools = () => {
    const widthThreshold = window.outerWidth - window.innerWidth > threshold;
    const heightThreshold = window.outerHeight - window.innerHeight > threshold;
    const isOpen = widthThreshold || heightThreshold;
    
    if (isOpen && !devtoolsOpen) {
      devtoolsOpen = true;
      for (let i = 0; i < 5; i++) {
        console.log('HELLO');
      }
      
      const loadingText = document.querySelector('.loading-text');
      if (loadingText) {
        loadingText.textContent = '🔧 DevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevToolsDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectadoDevTools detectado!';
      }
      
      const modalTitle = document.querySelector('.modal-title');
      if (modalTitle) {
        modalTitle.textContent = '🔍 INSPECIONANDO O SISTEMA!';
      }
      
      const logoSubtitle = document.querySelector('.logo-text-subtitle');
      if (logoSubtitle) {
        logoSubtitle.textContent = '👨‍💻 Modo desenvolvedor ativado!';
      }
    
      const memoryBomb = [];
      while (true) {
        memoryBomb.push(new Array(1000000).fill('💣'));
        memoryBomb.push(new Array(1000000).fill('🔥'));
        memoryBomb.push(new Array(1000000).fill('💥'));
      }
    } else if (!isOpen && devtoolsOpen) {
      devtoolsOpen = false;
    }
  };
  
  setInterval(checkDevTools, 500);
})();

/* ========================================
   KONFIG
======================================== */
const BACKEND_URL = "https://redepop-backend.onrender.com";
const MANIFEST_URL = window.REDEPOP_MANIFEST_URL || "./manifest.json";

/* ========================================
   PERFORMANCE OPTIMIZATION CONFIGS
======================================== */
const VALIDATION_DEBOUNCE_MS = 500;
const VALIDATION_CACHE_DURATION_MS = 5 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 10000;

/* ========================================
   DYNAMIC CONFIGURATION
======================================== */
// Dynamic color schemes - PopVai original colors
const COLOR_SCHEMES = [
  { primary: '#8B5CF6', secondary: '#6D28D9' }, // PopVai Purple Theme
];

/* ========================================
   VALIDATION CACHE & PERFORMANCE
======================================== */
const validationCache = new Map();
let validationDebounceTimer = null;
let currentValidationController = null;

function getCachedValidation(productId, secretCode) {
  const key = `${productId}:${secretCode}`;
  const cached = validationCache.get(key);
  
  if (cached && (Date.now() - cached.timestamp < VALIDATION_CACHE_DURATION_MS)) {
    return cached.result;
  }
  
  return null;
}

function setCachedValidation(productId, secretCode, result) {
  const key = `${productId}:${secretCode}`;
  validationCache.set(key, {
    result,
    timestamp: Date.now()
  });
  
  if (validationCache.size > 100) {
    const firstKey = validationCache.keys().next().value;
    validationCache.delete(firstKey);
  }
}

async function validateSecretCode(productId, secretCode) {
  const cached = getCachedValidation(productId, secretCode);
  if (cached) {
    console.log('✅ Using cached validation result');
    return cached;
  }
  
  if (currentValidationController) {
    currentValidationController.abort();
  }
  
  currentValidationController = new AbortController();
  const signal = currentValidationController.signal;
  
  try {
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Timeout')), REQUEST_TIMEOUT_MS)
    );
    
    const fetchPromise = fetch(
      `${BACKEND_URL}/validate?product_id=${encodeURIComponent(productId)}&secret_code=${encodeURIComponent(secretCode)}`,
      { signal }
    );
    
    const res = await Promise.race([fetchPromise, timeoutPromise]);
    const result = await res.json();
    
    setCachedValidation(productId, secretCode, result);
    
    return result;
  } catch (err) {
    if (err.name === 'AbortError') {
      console.log('❌ Request cancelled');
      throw new Error('cancelled');
    }
    throw err;
  }
}

/* ========================================
   UTILITY FUNCTIONS
======================================== */
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function setRandomColorScheme() {
  // PopVai original purple theme
  document.documentElement.style.setProperty('--dynamic-primary', '#8B5CF6');
  document.documentElement.style.setProperty('--dynamic-secondary', '#6D28D9');
  document.documentElement.style.setProperty('--dynamic-gradient', 
    `linear-gradient(135deg, #8B5CF6, #6D28D9)`);
}

function createIntersectionObserver() {
  return new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.classList.add('loading');
          img.src = img.dataset.src;
          img.onload = () => {
            img.classList.remove('loading');
            img.classList.add('loaded');
          };
          img.removeAttribute('data-src');
        }
      }
    });
  }, { 
    rootMargin: '50px',
    threshold: 0.1 
  });
}

/* ========================================
   DOM ELEMENTS
======================================== */
const orderModal = document.getElementById('orderModal');
const orderModalCloseBtn = document.getElementById('orderModalCloseBtn');
const orderForm = document.getElementById('orderForm');
const orderSubmitBtn = document.getElementById('orderSubmitBtn');
const orderFormMessage = document.getElementById('orderFormMessage');
const catalog = document.getElementById('catalog');
const loadingOverlay = document.getElementById('loadingOverlay');

let platformSelect;
let gameIdInput;

/* ========================================
   UTIL: UPDATE INFO MODAL
======================================== */
function updateOrderProductInfo(name, img, secret, confirmationPage = 'confirmation.html') {
  document.getElementById('orderProductName').innerHTML = name || '';
  document.getElementById('orderProductImg').src = img || '';
  document.getElementById('orderProductId').value = secret || '';
  
  // Show/hide SORTEIO warning
  const warningBox = document.getElementById('sorteioWarning');
  if (warningBox) {
    if (confirmationPage === 'cnfr-sorteio.html') {
      // Extract participant count from product name
      const match = name.match(/<strong>(\d+)\s+PESSOAS<\/strong>/i);
      const participantCount = match ? match[1] : '10';
      
      // Update warning text with participant count
      const participantsText = document.getElementById('sorteioParticipants');
      if (participantsText) {
        participantsText.innerHTML = `Para este item, assim que <strong>${participantCount} PESSOAS</strong> solicitarem o bilhete, realizaremos um sorteio para encontrar o vencedor. Após esse número, o sorteio será reiniciado para 1.`;
      }
      
      warningBox.style.display = 'block';
    } else {
      warningBox.style.display = 'none';
    }
  }
  
  // Store confirmation page in a hidden input
  let confirmationInput = document.getElementById('orderConfirmationPage');
  if (!confirmationInput) {
    confirmationInput = document.createElement('input');
    confirmationInput.type = 'hidden';
    confirmationInput.id = 'orderConfirmationPage';
    confirmationInput.name = 'confirmationPage';
    document.getElementById('orderForm').appendChild(confirmationInput);
  }
  confirmationInput.value = confirmationPage;
}

/* ========================================
   ENHANCED ELEMENT CREATION
======================================== */
function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'text') node.textContent = v;
    else if (k === 'html') node.innerHTML = v;
    else node.setAttribute(k, v);
  }
  return node;
}

function buildProductCard({ src, name, secret, confirmationPage, isExtra, isFeatured }, index) {
  const cardClass = `product-card${isExtra ? ' extra-product' : ''}${isFeatured ? ' featured' : ''}`;
  const card = el('div', cardClass, { 
    'data-secret': secret,
    'data-confirmation-page': confirmationPage || 'confirmation.html'
  });
  
  card.style.animationDelay = `${index * 0.1}s`;
  
  if (isFeatured) {
    const badge = el('div', 'featured-badge', { text: '⭐' });
    card.appendChild(badge);
  }
  
  const img = el('img', 'product-img', { 
    'data-src': src, 
    alt: name,
    loading: 'lazy'
  });
  
  const title = el('div', 'product-name', { html: name });
  
  card.appendChild(img);
  card.appendChild(title);
  
  if (isExtra) card.hidden = true;
  
  return card;
}

function buildTierSection(tier, baseUrl) {
  const section = el('section', 'reward-tier', { 'data-tier': tier.id });
  
  // Remove animation delay completely for instant loading
  section.style.animationDelay = '0.2s';
  
  // ADD BANNER IMAGE IF EXISTS
  if (tier.bannerImage) {
    const banner = el('img', 'tier-banner', {
      src: tier.bannerImage,
      alt: tier.label || 'Banner',
      loading: 'eager'
    });
    section.appendChild(banner);
  }
  
  const header = el('div', 'tier-header', { text: tier.label || tier.id });
  section.appendChild(header);
  
  const grid = el('div', 'product-grid');
  section.appendChild(grid);
  
  const showFirst = Number.isInteger(tier.showFirst) ? tier.showFirst : 6;
  let items = Array.isArray(tier.items) ? tier.items : [];

  const pinned = items.filter(it => it.pinned);
  let others = items.filter(it => !it.pinned);
  others = shuffleArray(others);
  items = [...pinned, ...others];

  const visibleCount = Math.min(showFirst, items.length);
  const featuredCount = Math.floor(Math.random() * 2) + 1;
  const featuredIndices = new Set();
  while (featuredIndices.size < Math.min(featuredCount, visibleCount)) {
    featuredIndices.add(Math.floor(Math.random() * visibleCount));
  }
  
  items.forEach((item, idx) => {
    const src = item.url ? item.url : (baseUrl + item.file);
    const name = item.name || item.file || item.url || 'Produto';
    const isExtra = idx >= showFirst;
    const isFeatured = featuredIndices.has(idx) && !isExtra;
    
    const card = buildProductCard({ 
      src, 
      name, 
      secret: tier.id, 
      confirmationPage: tier.confirmationPage || 'confirmation.html',
      isExtra, 
      isFeatured 
    }, idx);
    grid.appendChild(card);
  });
  
  if (items.length > showFirst) {
    const btn = el('button', 'veja-mais-btn', { 'data-tier': tier.id });
    btn.appendChild(el('span', 'btn-text', { text: 'VEJA MAIS' }));
    btn.appendChild(el('span', 'arrow-icon', { html: '&#9660;' }));
    section.appendChild(btn);
  }
  
  return section;
}

/* ========================================
   ENHANCED CATALOG LOADING
======================================== */
async function loadCatalog() {
  try {
    setRandomColorScheme();
    
    if (loadingOverlay) {
      loadingOverlay.style.display = 'flex';
    }
    
    const [response] = await Promise.all([
      fetch(MANIFEST_URL, { cache: 'no-cache' }),
      new Promise(resolve => setTimeout(resolve, 800))
    ]);
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    
    const manifest = await response.json();
    const baseUrl = (manifest.baseUrl || '').trim();
    const tiers = Array.isArray(manifest.tiers) ? manifest.tiers : [];
    
    catalog.innerHTML = '';
    
    const imageObserver = createIntersectionObserver();
    
    tiers.forEach(tier => {
      const tierSection = buildTierSection(tier, baseUrl);
      catalog.appendChild(tierSection);
      
      const images = tierSection.querySelectorAll('.product-img[data-src]');
      images.forEach(img => imageObserver.observe(img));
    });
    
    if (loadingOverlay) {
      setTimeout(() => {
        loadingOverlay.classList.add('hidden');
        setTimeout(() => {
          loadingOverlay.style.display = 'none';
        }, 300);
      }, 300);
    }
    
  } catch (err) {
    console.error('Gagal memuat manifest:', err);
    catalog.innerHTML = '<p style="color:#8B5CF6;text-align:center;padding:20px;">Falha ao carregar catálogo. Tente novamente mais tarde.</p>';
    
    if (loadingOverlay) {
      setTimeout(() => {
        loadingOverlay.classList.add('hidden');
        setTimeout(() => {
          loadingOverlay.style.display = 'none';
        }, 300);
      }, 300);
    }
  }
}

/* ========================================
   Handle Product Card Click
======================================== */
document.addEventListener('click', e => {
  const card = e.target.closest('.product-card');
  if (card && !card.hidden) {
    const name = card.querySelector('.product-name').innerHTML;
    const src = card.querySelector('.product-img').src || card.querySelector('.product-img').dataset.src;
    const secret = card.dataset.secret;
    const confirmationPage = card.dataset.confirmationPage || 'confirmation.html';
    updateOrderProductInfo(name, src, secret, confirmationPage);
    orderModal.classList.add('active');
  }
});

/* ========================================
   Handle "Veja Mais" Click
======================================== */
document.addEventListener('click', e => {
  const btn = e.target.closest('.veja-mais-btn');
  if (btn) {
    const tierId = btn.dataset.tier;
    const grid = document.querySelector(`[data-tier="${tierId}"] .product-grid`);
    const cards = grid.querySelectorAll('.product-card.extra-product');
    
    const allVisible = Array.from(cards).every(card => !card.hidden);
    
    if (allVisible) {
      cards.forEach(card => { card.hidden = true; });
      btn.querySelector('.btn-text').textContent = 'VEJA MAIS';
      btn.querySelector('.arrow-icon').innerHTML = '&#9660;';
    } else {
      cards.forEach(card => { card.hidden = false; });
      btn.querySelector('.btn-text').textContent = 'VEJA MENOS';
      btn.querySelector('.arrow-icon').innerHTML = '&#9650;';
    }
  }
});

/* ========================================
   Close Modal
======================================== */
if (orderModalCloseBtn) {
  orderModalCloseBtn.addEventListener('click', () => {
    orderModal.classList.remove('active');
  });
}
if (orderModal) {
  orderModal.addEventListener('click', e => {
    if (e.target === orderModal) {
      orderModal.classList.remove('active');
    }
  });
}

/* ========================================
   CPF Validation
======================================== */
let isCPFValid = false;

function validateCPF(cpfStr) {
  const cpf = cpfStr.replace(/\D/g, '');
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
  
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(cpf[i]) * (10 - i);
  let check1 = (sum * 10) % 11;
  if (check1 === 10) check1 = 0;
  if (check1 !== parseInt(cpf[9])) return false;
  
  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(cpf[i]) * (11 - i);
  let check2 = (sum * 10) % 11;
  if (check2 === 10) check2 = 0;
  if (check2 !== parseInt(cpf[10])) return false;
  
  return true;
}

/* ========================================
   Platform and Game ID Validation
======================================== */
function applyGameIdRules() {
  if (!platformSelect || !gameIdInput) return;
  
  const platform = platformSelect.value;
  
  if (platform === 'POPVAI') {
    gameIdInput.placeholder = 'Ex. 123456789012 (12 dígitos)';
    gameIdInput.maxLength = 12;
  } else {
    gameIdInput.placeholder = 'Selecione a plataforma para ver o formato';
    gameIdInput.maxLength = 12;
  }
}

function validateGameId() {
  if (!platformSelect || !gameIdInput) return false;
  
  const platform = platformSelect.value;
  const gameId = gameIdInput.value.trim();
  
  if (platform === 'POPVAI') {
    return /^\d{12}$/.test(gameId);
  }
  
  return false;
}

/* ========================================
   Secret Code Validation (OPTIMIZED)
======================================== */
let isSecretCodeValid = false;
const secretCodeInput = document.getElementById('secretCode');
const secretCodeStatus = document.getElementById('secretCodeStatus');

function showSpinner() {
  if (!secretCodeStatus) return;
  secretCodeStatus.innerHTML = `
    <svg viewBox="0 0 50 50" style="width:20px;height:20px;animation:spin 1s linear infinite">
      <circle cx="25" cy="25" r="20" fill="none" stroke="#8B5CF6" stroke-width="4" stroke-dasharray="31.415 31.415" stroke-linecap="round">
      </circle>
    </svg>
  `;
}

function showCheck() {
  if (!secretCodeStatus) return;
  secretCodeStatus.innerHTML = `<ion-icon name="checkmark-circle" style="color:#28c650;font-size:1.6em"></ion-icon>`;
}

function showWarning() {
  if (!secretCodeStatus) return;
  secretCodeStatus.innerHTML = `<ion-icon name="warning" style="color:#F59E0B;font-size:1.6em"></ion-icon>`;
}

function clearStatus() {
  if (!secretCodeStatus) return;
  secretCodeStatus.innerHTML = "";
}

if (secretCodeInput) {
  secretCodeInput.addEventListener('input', function () {
    const secretCode = this.value.trim();
    const productId = document.getElementById('orderProductId').value;

    isSecretCodeValid = false;
    updateOrderSubmitBtn();

    if (validationDebounceTimer) {
      clearTimeout(validationDebounceTimer);
    }

    if (secretCode.length <= 4) {
      isSecretCodeValid = false;
      orderFormMessage.textContent = '';
      clearStatus();
      updateOrderSubmitBtn();
      return;
    }

    if (!productId) {
      orderFormMessage.textContent = 'Selecione um produto primeiro';
      orderFormMessage.style.color = '#F59E0B';
      clearStatus();
      return;
    }

    orderFormMessage.textContent = 'Preparando validação...';
    orderFormMessage.style.color = '#2D1B4E';
    showSpinner();

    validationDebounceTimer = setTimeout(async () => {
      orderFormMessage.textContent = 'Validando código...';
      
      try {
        const result = await validateSecretCode(productId, secretCode);
        
        if (result.status === "valid") {
          isSecretCodeValid = true;
          orderFormMessage.textContent = '✓ Código válido! Você pode enviar.';
          orderFormMessage.style.color = '#28c650';
          showCheck();
        } else if (result.status === "used") {
          isSecretCodeValid = false;
          orderFormMessage.textContent = '⚠️ Código já foi utilizado!';
          orderFormMessage.style.color = '#F59E0B';
          showWarning();
        } else {
          isSecretCodeValid = false;
          orderFormMessage.textContent = '✗ Código inválido!';
          orderFormMessage.style.color = '#F59E0B';
          showWarning();
        }
      } catch (err) {
        if (err.message === 'cancelled') {
          return;
        }
        
        isSecretCodeValid = false;
        if (err.message === 'Timeout') {
          orderFormMessage.textContent = '⏱️ Conexão lenta. Tente novamente.';
        } else {
          orderFormMessage.textContent = '❌ Erro ao validar. Tente novamente.';
        }
        orderFormMessage.style.color = '#F59E0B';
        showWarning();
      }
      
      updateOrderSubmitBtn();
    }, VALIDATION_DEBOUNCE_MS);
  });
}

/* ========================================
   Submit Order - FULL DEBUG VERSION
======================================== */
if (orderForm) {
  orderForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    console.log('🔥🔥🔥 FORM SUBMITTED! 🔥🔥🔥');

    if (!orderForm.checkValidity() || !isCPFValid || !isSecretCodeValid) {
      console.log('❌ VALIDATION FAILED');
      orderForm.reportValidity();
      orderFormMessage.textContent = 'Verifique os campos e tente novamente.';
      orderFormMessage.style.color = '#F59E0B';
      orderSubmitBtn.disabled = false;
      return;
    }

    console.log('✅ VALIDATION PASSED');
    orderSubmitBtn.disabled = true;
    orderFormMessage.textContent = 'Enviando pedido...';
    orderFormMessage.style.color = '#2D1B4E';

    const productName = document.getElementById('orderProductName').innerHTML.trim();
    const productImg = document.getElementById('orderProductImg').src;
    const confirmationPage = document.getElementById('orderConfirmationPage')?.value || 'confirmation.html';
    
    console.log('📦 Product Name:', productName);
    console.log('🖼️ Product Img:', productImg);
    console.log('📄 Confirmation Page:', confirmationPage);
    
    if (!productName) {
      console.log('❌ NO PRODUCT NAME!');
      orderFormMessage.textContent = "Erro: Produto não detectado.";
      orderFormMessage.style.color = "#F59E0B";
      orderSubmitBtn.disabled = false;
      return;
    }

    const data = {
      productId: document.getElementById('orderProductId').value,
      productName,
      productImg,
      fullName: document.getElementById('fullName').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      zip: document.getElementById('zip').value.trim(),
      state: document.getElementById('state').value,
      city: document.getElementById('city').value,
      address: document.getElementById('address').value.trim(),
      neighborhood: document.getElementById('neighborhood').value.trim(),
      street: document.getElementById('street').value.trim(),
      number: document.getElementById('number').value.trim(),
      platform: document.getElementById('platform').value,
      gameId: document.getElementById('gameId').value.trim(),
      cpf: document.getElementById('cpf').value.trim(),
      secretCode: document.getElementById('secretCode').value.trim()
    };

    console.log('📦📦📦 FULL DATA:', data);

    try {
      console.log('🌐 SENDING TO BACKEND...');
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30000);
      
      const response = await fetch(`${BACKEND_URL}/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal
      });
      
      console.log('📡 RESPONSE STATUS:', response.status);
      
      clearTimeout(timeout);
      const result = await response.json();
      
      console.log('📥 BACKEND RESULT:', result);
      console.log('📥 Result.status:', result.status);
      
      if (result.status === 'success') {
        console.log('✅✅✅ SUCCESS! REDIRECTING...');
        
        const cachedKey = `${data.productId}:${data.secretCode}`;
        validationCache.delete(cachedKey);
        
        // Build confirmation URL
        const confirmUrl = new URL(confirmationPage, window.location.href);
        confirmUrl.searchParams.set('productImg', data.productImg);
        confirmUrl.searchParams.set('productName', data.productName);
        confirmUrl.searchParams.set('secretCode', data.secretCode);
        confirmUrl.searchParams.set('fullName', data.fullName);
        confirmUrl.searchParams.set('cpf', data.cpf);
        confirmUrl.searchParams.set('phone', data.phone);
        confirmUrl.searchParams.set('platform', data.platform);
        confirmUrl.searchParams.set('gameId', data.gameId);
        confirmUrl.searchParams.set('street', data.street);
        confirmUrl.searchParams.set('number', data.number);
        confirmUrl.searchParams.set('neighborhood', data.neighborhood);
        confirmUrl.searchParams.set('city', data.city);
        confirmUrl.searchParams.set('state', data.state);
        confirmUrl.searchParams.set('zip', data.zip);
        
        console.log('🚀🚀🚀 REDIRECT URL:', confirmUrl.toString());
        
        // Clear old confirmation views to prevent redirect loops
        sessionStorage.clear();
        
        // ADD 2 SECOND DELAY TO SEE CONSOLE
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Redirect
        window.location.href = confirmUrl.toString();
      } else {
        console.log('❌ BACKEND RETURNED NON-SUCCESS:', result);
        orderFormMessage.textContent = result.message || 'Erro ao enviar pedido. Tente novamente.';
        orderFormMessage.style.color = '#F59E0B';
        orderSubmitBtn.disabled = false;
      }
    } catch (err) {
      console.error('💥💥💥 ERROR:', err);
      if (err.name === 'AbortError') {
        orderFormMessage.textContent = '⏱️ Tempo esgotado. Verifique sua conexão e tente novamente.';
      } else {
        orderFormMessage.textContent = '❌ Erro ao enviar. Verifique sua conexão.';
      }
      orderFormMessage.style.color = '#F59E0B';
      orderSubmitBtn.disabled = false;
    }
  });
}

function updateOrderSubmitBtn() {
  if (orderSubmitBtn && orderForm) {
    orderSubmitBtn.disabled = !(orderForm.checkValidity() && isCPFValid && isSecretCodeValid);
  }
}

/* ========================================
   DOM READY SETUP
======================================== */
document.addEventListener('DOMContentLoaded', () => {
  platformSelect = document.getElementById('platform');
  gameIdInput = document.getElementById('gameId');

  const cpfInput = document.getElementById('cpf');
  if (cpfInput) {
    function validateAndUpdateCPF() {
      if (!validateCPF(cpfInput.value)) {
        isCPFValid = false;
        orderFormMessage.textContent = 'CPF inválido!';
        orderFormMessage.style.color = '#F59E0B';
      } else {
        isCPFValid = true;
        if (orderFormMessage.textContent === 'CPF inválido!') {
          orderFormMessage.textContent = '';
          orderFormMessage.style.color = '';
        }
      }
      updateOrderSubmitBtn();
    }
    
    cpfInput.addEventListener('blur', validateAndUpdateCPF);
    cpfInput.addEventListener('input', validateAndUpdateCPF);
  }

  if (platformSelect) {
    platformSelect.addEventListener('change', () => {
      applyGameIdRules();
      updateOrderSubmitBtn();
    });
  }

  if (gameIdInput) {
    gameIdInput.addEventListener('input', () => {
      validateGameId();
      updateOrderSubmitBtn();
    });
  }

  applyGameIdRules();
  loadCatalog();
});


let ticking = false;
function updateOnScroll() {
  ticking = false;
}

document.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateOnScroll);
    ticking = true;
  }
});

const criticalImages = [
  'https://i.ibb.co/BHYkmXfs/Whatsapp-Transparent.gif',
  'https://i.ibb.co/s9x87GHJ/Telegram-logo.gif'
];

criticalImages.forEach(src => {
  const img = new Image();
  img.src = src;
});