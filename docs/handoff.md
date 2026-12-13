# Client Handoff — Retro Watch

Plain-English guide for running and sharing the app.

## What the site does
You pick a video on your phone or computer, choose PSP or 3DS, wait while your device converts it locally, then download the new file. Nothing is uploaded to a server.

## Hosting (GitHub Pages)
**Required one-time setting** (otherwise the live URL serves source TSX and only the skip link appears):

1. Open the repo on GitHub → **Settings → Pages**.
2. Under **Build and deployment**, choose one:
   - **Preferred:** Source = **GitHub Actions** (uses `.github/workflows/deploy-pages.yml`), or
   - **Fallback:** Source = **Deploy from a branch**, Branch = `main`, Folder = **`/site`** (committed production build).
3. Do **not** use Folder `/ (root)` — that publishes `src/main.tsx`, which browsers cannot run.
4. Site URL: `https://jamieatucker.github.io/Retro-Watch/` (keep the trailing slash).
5. HTTPS is required for installable PWAs.

After changing the setting, wait a minute and hard-refresh. Rebuild `site/` locally with `GITHUB_PAGES=true npm run build && rm -rf site && cp -R dist site` when updating the fallback folder.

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
