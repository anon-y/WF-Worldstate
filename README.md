# Warframe Worldstate Desktop (Electron Wrapper)

Packages `ghcr.io/wfcd/warframe-status:3.4.6` (`WFCD/warframe-status` v3.4.6) into a Windows desktop dashboard using Electron.

## Included Files
- `.github/workflows/build.yml` — Updated GitHub Actions workflow (`@v7` actions, no missing lockfile cache error, and native `biome.exe` copied to `node_modules\.bin\biome` for Windows `execFileSync` DTO formatting)
- `package.json` — Electron & `electron-builder` configuration
- `main.js` — Launches the local `warframe-status` backend on port `3001` and opens the UI window
- `index.html` — Dark-mode worldstate dashboard (Cetus, Orb Vallis, Cambion Drift, and Void Fissures)
- `setup-and-build.ps1` — One-command PowerShell script for building locally on Windows
