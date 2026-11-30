# Meletra app

This folder is the whole app. Put it online and anyone with the link can install Meletra on their phone or computer.

## What's in it
- `index.html`: the app
- `manifest.webmanifest`: the app's name, colours and icons, so it can be installed
- `sw.js`: lets the app open offline and load quickly
- `icons/`: home-screen and app icons

## Put it online with GitHub Pages (free, about 10 minutes)
1. Make a free account at github.com.
2. Click **New repository**. Name it `meletra`, set it to **Public**, and click **Create repository**.
3. Click **uploading an existing file**. Drag in **everything inside this folder**: index.html, manifest.webmanifest, sw.js, README.md and the icons folder. Then click **Commit changes**.
4. Go to **Settings → Pages**. Under "Branch", pick **main** and **/ (root)**, then click **Save**.
5. Wait a minute and refresh. Your link appears at the top, something like `https://yourname.github.io/meletra/`.

Send that link to your friends.

## How they install it
- **iPhone/iPad:** open the link in Safari, tap **Share**, then **Add to Home Screen**.
- **Android:** open the link in Chrome and tap **Install app** (or ⋮ → Install app).
- **Mac/PC:** open it in Chrome or Edge and click the install icon in the address bar.

The start page also shows an **Install Meletra** button wherever the browser supports it.

## Updating the app later
1. Upload the new `index.html` to the repository, replacing the old one.
2. Open `sw.js` and change `meletra-v1` to `meletra-v2` (then v3, and so on). This makes everyone's installed app download the new version.

Everyone keeps their own data through updates. Their planner lives on their own device, not on GitHub.

## Good to know
- Each person's planner is saved only on their own device. Deleting the app or clearing the browser deletes it, so the app nudges them to download backups.
- Double-clicking `index.html` still works for a quick look, but installing and offline mode only work from the web link.
- Google sign-in can be added later. Fill in `FIREBASE_CONFIG` in index.html and add your GitHub Pages address to Firebase's approved domains.
