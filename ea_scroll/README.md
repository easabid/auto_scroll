# EA Auto Reels Scroller 🎥

A Chrome extension that automatically scrolls Instagram reels when they finish playing. Watch reels hands-free with style!

## ✨ Features

- 🔄 **Auto-Scroll**: Automatically scrolls to the next reel when the current one ends
- ⏯️ **Start/Stop Control**: Easy toggle button to enable or disable auto-scrolling
- 💜 **Custom Branding**: Shows "ea is scrolling" notification in a purple badge for 2 seconds on each scroll
- 🎨 **Beautiful UI**: Sleek gradient interface with smooth animations
- 🎯 **Smart Detection**: Detects when videos end and scrolls at the perfect time

## 📦 Installation

### Option 1: Install from Source (Developer Mode)

1. **Download the Extension**
   - Download or clone this repository to your computer
   - Extract the files if downloaded as a ZIP

2. **Open Chrome Extensions Page**
   - Open Google Chrome
   - Navigate to `chrome://extensions/`
   - Or click the three dots menu → More Tools → Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top right corner

4. **Load the Extension**
   - Click "Load unpacked" button
   - Select the `ea_scroll` folder containing the extension files
   - The extension should now appear in your extensions list

5. **Pin the Extension** (Optional)
   - Click the puzzle piece icon in Chrome toolbar
   - Find "EA Auto Reels Scroller"
   - Click the pin icon to keep it visible

## 🚀 How to Use

1. **Navigate to Instagram Reels**
   - Go to [instagram.com/reels](https://www.instagram.com/reels/)
   - Or click on any reel on Instagram

2. **Start Auto-Scroll**
   - Click the extension icon in your Chrome toolbar
   - Click the "Start Auto-Scroll" button
   - The status indicator will turn green showing "Active"

3. **Watch Reels Hands-Free**
   - The extension will automatically scroll to the next reel when the current one ends
   - You'll see "ea is scrolling" notification appear briefly on each scroll

4. **Stop Auto-Scroll**
   - Click the extension icon again
   - Click "Stop Auto-Scroll" to disable the feature

## 📁 Project Structure

```
ea_scroll/
├── manifest.json       # Extension configuration
├── content.js          # Main auto-scroll logic
├── background.js       # Background service worker
├── popup.html          # Extension popup interface
├── popup.js            # Popup functionality
├── popup.css           # Popup styling
├── styles.css          # Content script styles
├── icon16.png          # 16x16 icon
├── icon48.png          # 48x48 icon
├── icon128.png         # 128x128 icon
└── README.md           # This file
```

## 🔧 How It Works

1. **Video Detection**: The extension monitors video elements on Instagram reels pages
2. **End Detection**: It checks when a video is about to end (within 0.5 seconds)
3. **Auto-Scroll**: Smoothly scrolls down one viewport height to load the next reel
4. **Notification**: Displays the custom "ea is scrolling" badge for 2 seconds
5. **State Management**: Remembers your on/off preference using Chrome storage

## 🎨 Customization

### Change Notification Text
Edit `content.js` line where it says:
```javascript
notificationElement.textContent = 'ea is scrolling';
```

### Change Notification Color
Edit `content.js` to modify the background color:
```javascript
background: #8B5CF6;  // Change this hex color
```

### Adjust Scroll Timing
Edit `content.js` to change when scrolling happens:
```javascript
if (timeRemaining <= 0.5 && timeRemaining > 0 && activeVideo !== currentVideo) {
  // Change 0.5 to scroll earlier or later
}
```

## 🐛 Troubleshooting

**Extension doesn't work:**
- Make sure you're on Instagram Reels page (instagram.com/reels/)
- Refresh the page after installing the extension
- Check that the extension is enabled in chrome://extensions/

**Auto-scroll not triggering:**
- Ensure the extension status shows "Active"
- Try clicking on a reel to make sure a video is playing
- Check browser console for any errors (F12 → Console tab)

**Notification not showing:**
- The notification appears only when auto-scrolling is active
- It shows for 2 seconds then fades out automatically
- Check if the page has been scrolled by the extension

## 💡 Tips

- Works best with a stable internet connection
- If reels aren't loading fast enough, the scroll might need adjustment
- You can pause/play videos manually while auto-scroll is active
- The extension only works on Instagram, it won't affect other websites

## 🔒 Privacy

This extension:
- ✅ Only runs on Instagram.com
- ✅ Does not collect any personal data
- ✅ Does not track your browsing history
- ✅ Does not communicate with external servers
- ✅ Stores only the on/off state locally

## 📝 License

Free to use and modify for personal use.

## 👤 Author

Created with 💜 by **EA**

---

Enjoy hands-free reel watching! 🎬✨
