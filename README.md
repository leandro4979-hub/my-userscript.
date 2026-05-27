# 🚫 YouTube Ultimate Ad Hunter

A powerful userscript that removes all YouTube ads (video ads, banners, overlays) and includes an auto‑updating filter list, SponsorBlock integration, and a small ad counter.

## ✨ Features

- **Blocks all YouTube ads** – video ads, banners, overlays, sponsored cards
- **Auto‑updating filters** – fetches the latest ad‑blocking rules from AdGuard every 24 hours
- **SponsorBlock integration** – automatically skips sponsored segments in videos
- **Ad counter** – shows how many ads have been blocked (bottom‑right corner)
- **Lightweight** – runs only on YouTube, no extra permissions

## 📥 Installation

### Prerequisites
- iOS device with **Userscripts** (free) or **Tampermonkey** ($2.99) installed from the App Store
- Safari browser

### Steps
1. Copy the **raw URL** of this script:  
   `https://raw.githubusercontent.com/leandro4979-hub/my-userscript/main/youtube-ad-hunter.user.js`
2. Open **Userscripts** app → tap **+** → **Add from URL** → paste the URL → **Download**
3. Enable the extension in **Settings** → **Safari** → **Extensions** → **Userscripts** → toggle ON
4. Open `youtube.com` in Safari – the script runs automatically. You should see a small counter at the bottom‑right.

## 🛠️ Manual Installation (if the above doesn't work)
1. Download the `.user.js` file from this repository
2. Open it in Safari → Userscripts will offer to install it
3. Confirm installation

## 🔧 How It Works
- Every 24 hours, the script downloads the latest YouTube ad filters from [AdGuard's official filter list](https://github.com/AdguardTeam/AdguardFilters).
- It then removes any DOM elements matching those filters.
- It also listens for the "Skip Ad" button and clicks it instantly.
- SponsorBlock API is called to fetch sponsor timestamps and skip them automatically.

## 📋 Permissions
- `@connect raw.githubusercontent.com` – allows fetching updated filter lists
- `@match *://*.youtube.com/*` – only runs on YouTube

## ❓ Troubleshooting

### "A userscript wants to access a cross‑origin resource" popup
- This is normal. Click **Allow** once, or add `// @connect raw.githubusercontent.com` to the script header (already included in the latest version).

### Ads still appear?
- Refresh the page. The script runs at `document-start`, so it should catch ads immediately. If problems persist, check that Userscripts is enabled in Safari settings.

### Counter doesn't show?
- Make sure you're on a YouTube video page. The counter only appears when a video is playing.

## 📄 License
MIT – free to use, modify, and share.

## 👤 Author
leandro4979-hub

---

Enjoy ad‑free YouTube! 🎉