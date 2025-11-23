// EA Auto Reels Scroller - Popup Script

// Dynamic text generation for protection (runs on load)
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('appTitle').textContent = String.fromCharCode(69,65,32,65,117,116,111,32,82,101,101,108,115);
  document.getElementById('appSubtitle').textContent = atob('U2Nyb2xsIHJlZWxzIGF1dG9tYXRpY2FsbHk=');
  document.getElementById('info1').textContent = String.fromCharCode(240,159,142,165,32,78,97,118,105,103,97,116,101,32,116,111,32,73,110,115,116,97,103,114,97,109,32,82,101,101,108,115);
  document.getElementById('info2').textContent = atob('4pazvuKPuCBDbGljayBTdGFydCB0byBlbmFibGUgYXV0by1zY3JvbGw=');
  document.getElementById('info3').textContent = String.fromCharCode(240,159,148,132,32,82,101,101,108,115,32,119,105,108,108,32,97,117,116,111,45,115,99,114,111,108,108,32,119,104,101,110,32,116,104,101,121,32,101,110,100);
  document.getElementById('footerText').textContent = atob('TWFkZSB3aXRoIPCfkpwgYnkgRUE=');
});

const toggleButton = document.getElementById('toggleButton');
const buttonText = document.getElementById('buttonText');
const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');

// Encoded button text for protection
const _btnStart = atob('U3RhcnQgQXV0by1TY3JvbGw=');
const _btnStop = atob('U3RvcCBBdXRvLVNjcm9sbA==');
const _statusActive = String.fromCharCode(65,99,116,105,118,101);
const _statusStopped = String.fromCharCode(83,116,111,112,112,101,100);
const _statusNotInsta = atob('Tm90IG9uIEluc3RhZ3JhbQ==');
const _btnGoInsta = String.fromCharCode(71,111,32,116,111,32,73,110,115,116,97,103,114,97,109,32,82,101,101,108,115);

let isEnabled = false;

// Get current status on popup open
async function getStatus() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab.url.includes('instagram.com')) {
      updateUI(false, true);
      return;
    }

    chrome.storage.local.get(['autoScrollEnabled'], (result) => {
      isEnabled = result.autoScrollEnabled || false;
      updateUI(isEnabled, false);
    });
  } catch (error) {
    console.error('Error getting status:', error);
    updateUI(false, true);
  }
}

// Update UI based on status
function updateUI(enabled, notOnInstagram = false) {
  isEnabled = enabled;
  
  if (notOnInstagram) {
    statusDot.className = 'status-dot inactive';
    statusText.textContent = _statusNotInsta;
    buttonText.textContent = _btnGoInsta;
    toggleButton.disabled = true;
    toggleButton.classList.add('disabled');
  } else {
    toggleButton.disabled = false;
    toggleButton.classList.remove('disabled');
    
    if (enabled) {
      statusDot.className = 'status-dot active';
      statusText.textContent = _statusActive;
      buttonText.textContent = _btnStop;
      toggleButton.classList.add('active');
    } else {
      statusDot.className = 'status-dot';
      statusText.textContent = _statusStopped;
      buttonText.textContent = _btnStart;
      toggleButton.classList.remove('active');
    }
  }
}

// Toggle auto-scroll
toggleButton.addEventListener('click', async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab.url.includes('instagram.com')) {
      // Open Instagram reels in new tab
      chrome.tabs.create({ url: 'https://www.instagram.com/reels/' });
      return;
    }

    isEnabled = !isEnabled;

    // Save state
    chrome.storage.local.set({ autoScrollEnabled: isEnabled });

    // Update UI immediately
    updateUI(isEnabled);

    // Send message to content script with better error handling
    try {
      await chrome.tabs.sendMessage(tab.id, {
        action: 'toggle',
        enabled: isEnabled
      });
    } catch (error) {
      // Content script not loaded yet, inject it
      console.log('Content script not loaded, injecting...');
      try {
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['content.js']
        });
        // Try sending message again after injection
        setTimeout(async () => {
          try {
            await chrome.tabs.sendMessage(tab.id, {
              action: 'toggle',
              enabled: isEnabled
            });
          } catch (e) {
            console.log('Reload required');
            chrome.tabs.reload(tab.id);
          }
        }, 500);
      } catch (injectError) {
        console.log('Need to reload page');
        chrome.tabs.reload(tab.id);
      }
    }
  } catch (error) {
    console.error('Error toggling:', error);
  }
});

// Initialize
getStatus();
