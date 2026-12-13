# Ghar Khata — GitHub se seedha phone me install (koi compile nahi)

Ye folder GitHub Pages par rakhte hi app ban jaata hai. Phone me Chrome se ek tap me **install** hota hai
(app drawer + home screen icon, browser bar ke bina) — APK/Android Studio/build kuch nahi chahiye.

## Setup (5 minute, ek baar)

1. GitHub par naya **public repository** banayein (jaise `ghar-khata`).
2. Is folder ki sabhi files repo ke **root** me upload karein:
   `index.html`, `install.html`, `manifest.webmanifest`, `sw.js`, `icons/` (folder ke saath).
3. Repo → **Settings → Pages → Build and deployment**: Source = **Deploy from a branch**, Branch = **main**, Folder = **/(root)** → Save.
4. 1–2 minute baad link banega: `https://USERNAME.github.io/REPO-NAME/`
5. **Firebase Console → Authentication → Settings → Authorized domains → Add domain** me `USERNAME.github.io` jod dein.

## Phone me install

- Link (ya `.../install.html`) **Chrome** me kholein → **App Install Karein** dabayein → **Install**.
- Button na aaye to Chrome menu **⋮ → Install app**.
- App ke andar bhi upar ek "Install" banner aur **Mera Khata** me install button aata hai.
- WhatsApp ke andar link khule to "Open in Chrome" karein.
- iPhone: Safari → Share ⬆️ → Add to Home Screen.

## Update kaise karein

GitHub par `index.html` replace karein. Phone ki app agli baar khulne par apne aap naya version le leti hai.
(Zarurat padne par `sw.js` me `CACHE_VERSION` badal dein.)
