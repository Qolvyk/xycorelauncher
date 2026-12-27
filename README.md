# XycoreStudios — X-Core-Launcher website

Static site (plain HTML, CSS, JS — no build step, no external requests).
These files sit at the root of `Qolvyk/xycorelauncher` and are served with GitHub Pages.

## Files

```
index.html          main page
styles.css          flat editorial styling
script.js           download-button behaviour
x-core-logo.png     X-CORE mark
README.md           this file
```

## APK hosting (GitHub Releases)

The APK is **not** stored in the repository — it is 233.7 MB, above the 25 MB
GitHub web-upload limit. It lives on GitHub Releases instead (2 GB limit per asset):

- Release page: https://github.com/Qolvyk/xycorelauncher/releases/tag/1.0
- Direct APK: https://github.com/Qolvyk/xycorelauncher/releases/download/1.0/x-core-launcher.apk

Every download button on the page points at the direct APK link above.

When a new build is ready, attach it to a new release (or replace the asset on the
existing release) and update the version number in the URLs inside `index.html`
(search for `releases/download/1.0/`). Also refresh the SHA-256 line in the
Download section:

```powershell
(Get-FileHash app\build\outputs\apk\debug\app-debug.apk -Algorithm SHA256).Hash.ToLower()
```

## Publish with GitHub Pages

1. Push these files to the repo root (branch `main`).
2. Repo → Settings → Pages → Source: **Deploy from a branch** → Branch `main`, folder `/ (root)` → Save.
3. The site goes live at https://qolvyk.github.io/xycorelauncher/.

## Run locally

```powershell
python -m http.server 8137
```

Then open `http://127.0.0.1:8137/`. The APK download still comes from GitHub Releases.
