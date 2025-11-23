// EA Auto Reels Scroller - Content Script
let isAutoScrollEnabled = false;
let videoCheckInterval = null;
let currentVideo = null;
let notificationElement = null;

// Encoded strings for protection
const _txt1 = atob('ZWEgaXMgc2Nyb2xsaW5n');
const _txt2 = String.fromCharCode(69,65,32,65,117,116,111,32,82,101,101,108,115,32,83,99,114,111,108,108,101,114,32,105,110,105,116,105,97,108,105,122,101,100);
const _txt3 = atob('QXV0by1zY3JvbGwgc3RhcnRlZCAtIHdhdGNoaW5nIGZvciB2aWRlbyBlbmRpbmdz');
const _txt4 = atob('QXV0by1zY3JvbGwgc3RvcHBlZA==');
const _txt5 = String.fromCharCode(86,105,100,101,111,32,101,110,100,101,100,32,101,118,101,110,116,32,102,105,114,101,100);
const _txt6 = atob('U2Nyb2xsaW5nIHRvIG5leHQgcmVlbA==');

// Initialize the extension
function init() {
  console.log(_txt2);
  
  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('Message received:', request);
    
    if (request.action === 'toggle') {
      isAutoScrollEnabled = request.enabled;
      if (isAutoScrollEnabled) {
        startAutoScroll();
      } else {
        stopAutoScroll();
      }
      sendResponse({ success: true, enabled: isAutoScrollEnabled });
      return true; // Keep channel open for async response
    } else if (request.action === 'getStatus') {
      sendResponse({ enabled: isAutoScrollEnabled });
      return true;
    }
  });

  // Get initial state
  chrome.storage.local.get(['autoScrollEnabled'], (result) => {
    isAutoScrollEnabled = result.autoScrollEnabled || false;
    if (isAutoScrollEnabled) {
      startAutoScroll();
    }
  });

  createNotificationElement();
}

// Create the notification element
function createNotificationElement() {
  if (notificationElement) return;
  
  notificationElement = document.createElement('div');
  notificationElement.id = btoa('ea-notif').replace(/=/g, '');
  notificationElement.textContent = _txt1;
  notificationElement.style.cssText = `
    position: fixed;
    right: 50%;
    top: 50%;
    transform: translate(50%, -50%);
    background: #8B5CF6;
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 16px;
    font-weight: 600;
    z-index: 999999;
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
    box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
  `;
  document.body.appendChild(notificationElement);
  
  // Integrity protection - monitors and restores text if changed
  setInterval(() => {
    if (notificationElement && notificationElement.textContent !== _txt1) {
      notificationElement.textContent = _txt1;
    }
  }, 100);
}

// Show notification
function showScrollNotification() {
  if (!notificationElement) createNotificationElement();
  
  notificationElement.style.opacity = '1';
  
  setTimeout(() => {
    notificationElement.style.opacity = '0';
  }, 2000);
}

// Start auto-scroll
function startAutoScroll() {
  console.log(_txt3);
  
  if (videoCheckInterval) {
    clearInterval(videoCheckInterval);
  }
  
  // Continuously add event listeners to current video (like original)
  videoCheckInterval = setInterval(() => {
    if (isAutoScrollEnabled) {
      const currentVid = getCurrentVideo();
      if (currentVid) {
        // Remove loop so video can end
        currentVid.removeAttribute('loop');
        // Add ended event listener
        currentVid.addEventListener('ended', handleVideoEnded);
      }
    }
  }, 100); // Check every 100ms like original
}

// Stop auto-scroll
function stopAutoScroll() {
  console.log(_txt4);
  
  if (videoCheckInterval) {
    clearInterval(videoCheckInterval);
    videoCheckInterval = null;
  }
  document.removeEventListener('ended', handleVideoEnded, true);
  currentVideo = null;
}

// Handle video ended event
function handleVideoEnded(event) {
  if (!isAutoScrollEnabled) {
    const video = event?.target;
    if (video) {
      video.setAttribute('loop', 'true');
      video.removeEventListener('ended', handleVideoEnded);
    }
    return;
  }
  
  console.log(_txt5);
  scrollToNextReel();
}

// Get the current video in viewport
function getCurrentVideo() {
  const videos = Array.from(document.querySelectorAll('main video'));
  
  return videos.find((video) => {
    const videoRect = video.getBoundingClientRect();
    const isVideoInView =
      videoRect.top >= 0 &&
      videoRect.left >= 0 &&
      videoRect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      videoRect.right <= (window.innerWidth || document.documentElement.clientWidth);
    return isVideoInView;
  });
}

// Check if video ended and scroll
function checkAndScroll() {
  // Check if we're on Instagram reels page
  const isReelsPage = window.location.pathname.includes('/reels') || 
                      window.location.href.includes('/reels/');
  
  if (!isReelsPage) {
    return;
  }

  const activeVideo = getCurrentVideo();
  
  if (!activeVideo) {
    return;
  }

  // Remove loop attribute to allow video to end
  if (activeVideo.hasAttribute('loop')) {
    activeVideo.removeAttribute('loop');
  }

  // Skip if video is not loaded or has no duration
  if (!activeVideo.duration || isNaN(activeVideo.duration)) {
    return;
  }

  // Check if video has ended or is very close to ending
  const timeRemaining = activeVideo.duration - activeVideo.currentTime;
  const isNearEnd = timeRemaining <= 0.8 && timeRemaining >= 0;
  
  // Debug logging
  if (activeVideo !== currentVideo) {
    console.log('Video duration:', activeVideo.duration, 'Current time:', activeVideo.currentTime, 'Time remaining:', timeRemaining);
  }
  
  // Trigger scroll when video is about to end
  if (isNearEnd && currentVideo !== activeVideo) {
    console.log('Video ending, will scroll');
    currentVideo = activeVideo;
    
    // Wait for video to actually finish then scroll
    setTimeout(() => {
      scrollToNextReel();
      // Reset after scroll completes
      setTimeout(() => {
        currentVideo = null;
      }, 1500);
    }, Math.max(timeRemaining * 1000, 100));
  }
  
  // Reset tracking if video was restarted or changed
  if (currentVideo && activeVideo !== currentVideo) {
    if (activeVideo.currentTime < 2) {
      currentVideo = null;
    }
  }
}

// Scroll to next reel
function scrollToNextReel() {
  console.log(_txt6);
  
  // Get all videos
  const videos = Array.from(document.querySelectorAll('main video'));
  const currentVideo = getCurrentVideo();
  
  if (!currentVideo) {
    console.log('No current video found');
    return;
  }
  
  // Find current video index
  const currentIndex = videos.findIndex(vid => vid === currentVideo);
  
  if (currentIndex === -1) {
    console.log('Current video not in list');
    return;
  }
  
  // Get next video
  const nextVideo = videos[currentIndex + 1];
  
  if (nextVideo) {
    console.log('Scrolling to next video using scrollIntoView');
    // Use scrollIntoView like the original extension
    nextVideo.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'center'
    });
    
    // Show notification
    showScrollNotification();
  } else {
    console.log('No next video found, trying window scroll');
    // Fallback to window scroll
    window.scrollBy({
      top: window.innerHeight,
      behavior: 'smooth'
    });
    
    showScrollNotification();
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
