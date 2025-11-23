# Debug Instructions

If the extension still doesn't scroll automatically, follow these steps:

## 1. Reload the Extension
1. Go to `chrome://extensions/`
2. Find "EA Auto Reels Scroller"
3. Click the refresh icon (or toggle it off and on)

## 2. Test on Instagram Reels
1. Go to https://www.instagram.com/reels/
2. Make sure you're logged in
3. Let a reel start playing
4. Click the extension icon and press "Start Auto-Scroll"

## 3. Check Console Logs
1. While on Instagram Reels page, press `F12` to open DevTools
2. Go to the "Console" tab
3. You should see messages like:
   - "EA Auto Reels Scroller initialized"
   - "Auto-scroll started - watching for video endings"
   - "Video duration: X Current time: Y Time remaining: Z"
   - "Video ending, will scroll"
   - "Scrolling to next reel"

## 4. Common Issues & Solutions

### Issue: No console logs appearing
**Solution:** The content script isn't loading
- Reload the extension
- Refresh the Instagram page
- Make sure you're on instagram.com/reels

### Issue: Logs show but "Not on reels page"
**Solution:** URL detection issue
- Make sure you're on a URL like: instagram.com/reels/ or instagram.com/reels/xxx
- Try clicking on a reel directly

### Issue: "No videos found"
**Solution:** Videos not loaded yet
- Wait a few seconds for the page to fully load
- Scroll manually once to trigger video loading

### Issue: Logs show video info but no scrolling happens
**Solution:** Try manual scroll test
- Open console (F12)
- Type: `window.scrollBy({top: window.innerHeight, behavior: 'smooth'})`
- If this doesn't work, Instagram's page structure may have changed

### Issue: Video doesn't end or loops
**Solution:** Some reels are set to loop
- Try with different reels
- Some very short reels (< 5 seconds) might restart before scroll triggers

## 5. Alternative Scroll Method

If automatic detection doesn't work, you can manually test scrolling:

1. Open Console (F12) on Instagram Reels
2. Paste this code:
```javascript
// Force scroll
setInterval(() => {
  const videos = document.querySelectorAll('video');
  if (videos.length > 0) {
    const video = videos[0];
    if (video.duration - video.currentTime < 1) {
      window.scrollBy({top: window.innerHeight, behavior: 'smooth'});
    }
  }
}, 500);
```

## 6. Report Issue

If none of the above works, please provide:
- Chrome version
- Console error messages (if any)
- Instagram page URL
- Screenshot of the console logs

The extension now uses multiple scroll methods and should work with Instagram's structure.
