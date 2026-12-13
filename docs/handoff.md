# Client Handoff — Retro Watch

Plain-English guide for running and sharing the app.

## What the site does
You pick a video on your phone or computer, choose PSP or 3DS, wait while your device converts it locally, then download the new file. Nothing is uploaded to a server.

## Hosting (GitHub Pages)
This project is set up for **Deploy from a branch → `main` → `/ (root)`** (GitHub’s default for this repo).

1. Production files live at the **repo root**: `index.html`, `assets/`, `manifest.json`, icons, `sw.js`, `.nojekyll`.
2. Vite source entry is kept in `index.vite.html`. `npm run build:pages` builds with `base: /Retro-Watch/` and copies `dist/` onto the root for Pages.
3. Local development: `npm run dev` restores the Vite entry via `predev`, then starts the dev server.
4. Site URL: `https://jamieatucker.github.io/Retro-Watch/` (trailing slash). HTTPS required for PWA install.
5. Optional: `.github/workflows/deploy-pages.yml` can still deploy from Actions if you later switch Pages source.

## Using the converter
1. Tap **Upload video** and choose a clip.
2. Select **PlayStation Portable** or **Nintendo 3DS**.
3. Tap **Convert for handheld**, then **Download**.
4. Copy the file to the handheld’s memory card (PSP `VIDEO` folder; 3DS SD card—rename to `ABC_0001.AVI` style if Camera does not list it).

## Troubleshooting
- First convert may take time while encoder files download.
- Very large videos may fail on phones with little free memory—try a shorter clip.
- If install is missing, use Safari/Chrome “Add to Home Screen” (see README).

## Environment
Modern Chrome, Edge, Firefox, or Safari on desktop or mobile. No special hardware. Optional power-user scripts in `utils/` need desktop `ffmpeg` installed.
