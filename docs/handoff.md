# Client Handoff — Retro Watch

Plain-English guide for running and sharing the app.

## What the site does
You pick a video on your phone or computer, choose PSP or 3DS, wait while your device converts it locally, then download the new file. Nothing is uploaded to a server.

## Hosting (GitHub Pages)
1. Pushes to `main` run `.github/workflows/deploy-pages.yml`, which builds the Vite app and deploys the `dist/` artifact.
2. In the GitHub repo: **Settings → Pages → Build and deployment → Source: GitHub Actions** (not “Deploy from a branch”). Serving the raw repo root shows only the skip link because browsers cannot run `src/main.tsx`.
3. Site URL: `https://jamieatucker.github.io/Retro-Watch/` (trailing slash). Production builds use `base: /Retro-Watch/`.
4. Open the published URL over HTTPS (required for installable PWAs).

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
