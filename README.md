# XycoreStudios — X-Core-Launcher website

[![x-core-launcher downloads](https://img.shields.io/github/downloads/Qolvyk/xycorelauncher/total?label=x-core-launcher%20downloads&color=2ea44f&logo=github)](https://github.com/Qolvyk/xycorelauncher/releases)

**Total X-Core-Launcher downloads: 90** across all GitHub releases (live count in the badge above; snapshot 1 Jan 2027).

| Release | APK downloads |
| --- | ---: |
| [1.5](https://github.com/Qolvyk/xycorelauncher/releases/tag/1.5) | 2 |
| [1.3](https://github.com/Qolvyk/xycorelauncher/releases/tag/1.3) | 59 |
| [1.0](https://github.com/Qolvyk/xycorelauncher/releases/tag/1.0) | 29 |
| **Total** | **90** |

Static site (plain HTML, CSS, JS — no build step, no external requests).
These files sit at the root of `Qolvyk/xycorelauncher` on branch `main` and are
deployed at https://xycorelauncher.vercel.app/ through Vercel's Git integration.

## Files

```
index.html          main page
styles.css          flat editorial styling
script.js           download-button behaviour
x-core-logo.png     X-CORE mark
_headers            response headers (repo only)
README.md           this file
```

## APK hosting (GitHub Releases)

The APK is **not** stored in the repository — it is ~234 MB, above the 25 MB
GitHub web-upload limit. It lives on GitHub Releases instead (2 GB limit per asset):

- Release page: https://github.com/Qolvyk/xycorelauncher/releases/tag/1.5
- Direct APK: https://github.com/Qolvyk/xycorelauncher/releases/download/1.5/x-core-launcher.apk

Every download button on the page points at the direct APK link above.

The in-app update checker reads the public GitHub Releases feed and picks the newest
non-draft, non-prerelease release (`Settings > Updates > Check`). Publish each new
version as a normal release (not a prerelease) with `x-core-launcher.apk` attached.

When a new build is ready:

1. Create a new release tagged with the version name (for example `1.5`), attach the
   APK renamed to `x-core-launcher.apk`, and keep the release body as the update notes.
2. Update the version in the URLs inside `index.html` (search for
   `releases/download/1.5/`), the size strings, the version specs and the SHA-256 line:

```powershell
(Get-FileHash app\build\outputs\apk\debug\app-debug.apk -Algorithm SHA256).Hash.ToLower()
```

3. Push the updated `index.html`, `styles.css` and `script.js` to `main`; Vercel
   redeploys automatically.

## Run locally

```powershell
python -m http.server 8137
```

Then open `http://127.0.0.1:8137/`. The APK download still comes from GitHub Releases.
