// Background service worker
chrome.runtime.onInstalled.addListener(() => {
  console.log('EA Auto Reels Scroller installed');
  
  // Set default state
  chrome.storage.local.set({ autoScrollEnabled: false });
});

// Listen for tab updates to inject content script if needed
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url && tab.url.includes('instagram.com')) {
    console.log('Instagram page loaded');
  }
});
