# Automated Setup & Windows EXE Builder for Warframe Worldstate Desktop
$ErrorActionPreference = "Stop"

Write-Host "1. Cloning WFCD/warframe-status v3.4.6 backend..." -ForegroundColor Cyan
if (-not (Test-Path "backend")) {
  git clone --branch v3.4.6 --depth 1 https://github.com/WFCD/warframe-status.git backend
}
Push-Location backend
npm install --include=dev
if (-not (Test-Path "node_modules\.bin\biome.cmd")) {
  npm install --save-dev @biomejs/biome
}
$biomeExe = Get-ChildItem -Path "node_modules\@biomejs" -Filter "biome*.exe" -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1
if ($biomeExe) {
  Copy-Item -Path $biomeExe.FullName -Destination "node_modules\.bin\biome" -Force
  Copy-Item -Path $biomeExe.FullName -Destination "node_modules\.bin\biome.exe" -Force
}
npm run build
Pop-Location

Write-Host "2. Installing Electron & build tools..." -ForegroundColor Cyan
npm install

Write-Host "3. Building portable Windows executable..." -ForegroundColor Cyan
npm run build:win

Write-Host "Done! Opening dist folder..." -ForegroundColor Green
explorer.exe (Join-Path (Get-Location) "dist")
