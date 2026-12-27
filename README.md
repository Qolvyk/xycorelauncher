# XycoreStudios — X-Core-Launcher website

Static site (plain HTML, CSS, JS — no build step, no external requests).

## Run locally

```powershell
python -m http.server 8137 --directory website
```

Then open `http://127.0.0.1:8137/`.

## Files

```
website/
  index.html               main page
  styles.css               flat editorial styling
  script.js                download-button behaviour
  x-core-logo.png          X-CORE mark
  x-core-launcher.apk      latest debug APK (v0.1.0, 233.7 MB)
  _headers                 Netlify / Cloudflare Pages headers (forces APK download)
```

## Deploy

Upload the `website/` folder to any static host (GitHub Pages, Netlify, Cloudflare
Pages, or your own server). Keep `index.html` at the root.

Whenever a new APK is built, replace `website/x-core-launcher.apk`:

```powershell
Copy-Item app\build\outputs\apk\debug\app-debug.apk website\x-core-launcher.apk -Force
```

Also update the version, size and SHA-256 shown on the page:

```powershell
(Get-FileHash website\x-core-launcher.apk -Algorithm SHA256).Hash.ToLower()
```

## Installing the APK

The Download button points straight at `x-core-launcher.apk` with the HTML
`download` attribute, so the browser saves the file immediately. Android does
not permit a website to install an APK silently — after the download, open the
file and confirm the system Install prompt (enable "Install unknown apps" for
the browser/file manager if asked).
