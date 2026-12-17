<#
.SYNOPSIS
  ITB Cyber Clinic — FigCraft <-> HTML Preview Parity Gate
.DESCRIPTION
  Memastikan setiap halaman & komponen di 04-html-preview/ memiliki pasangan resmi di FigCraft:
  1. Setiap file *.html di 04-html-preview/ wajib terdaftar di 00-design-system/screen-registry.json
  2. Setiap file .figcraft di registry wajib ada dan valid dibuka oleh figcraft-cli.exe info
  3. Setiap expectedFrames (Desktop 1440, Tablet 768, Mobile 390) wajib eksis di file .figcraft terkait
  4. Setiap usesComponents (UI-*) wajib eksis di 00-design-system/00-ui-kit.figcraft
#>

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$registryPath = Join-Path $root '00-design-system\screen-registry.json'
$figcraftCli = 'D:\ArtCraft\FigCraft\figcraft-cli.exe'

if (-not (Test-Path $registryPath)) {
  Write-Host "ERROR: screen-registry.json tidak ditemukan di $registryPath" -ForegroundColor Red
  exit 1
}
if (-not (Test-Path $figcraftCli)) {
  Write-Host "ERROR: figcraft-cli.exe tidak ditemukan di $figcraftCli" -ForegroundColor Red
  exit 1
}

$registry = Get-Content $registryPath -Raw -Encoding UTF8 | ConvertFrom-Json
$violations = @()

# Helper: parse all frame/node names inside a .figcraft file via Python (fast & exact)
function Get-FigCraftFrameNames {
  param([string]$FilePath)
  $py = @'
import sys, json, zipfile
p = sys.argv[1]
with zipfile.ZipFile(p, 'r') as z:
    doc = json.loads(z.read('document.json').decode('utf-8'))
names = set()
for n in doc.get('nodes', {}).values():
    if isinstance(n, dict):
        name = n.get('name')
        if isinstance(name, str) and name.strip():
            names.add(name.strip())
for nm in sorted(names):
    print(nm)
'@
  $out = $py | python - $FilePath
  if ($LASTEXITCODE -ne 0) { return $null }
  $set = @{}
  foreach ($line in $out) {
    if ($line) { $set[$line.Trim()] = $true }
  }
  return $set
}

# 1. Check all HTML files in 04-html-preview are registered
$htmlFiles = Get-ChildItem (Join-Path $root '04-html-preview\*.html')
$registeredHtml = @{}
foreach ($s in $registry.screens) {
  $registeredHtml[$s.html.Replace('\', '/')] = $true
}
foreach ($h in $htmlFiles) {
  $rel = ('04-html-preview/' + $h.Name)
  if (-not $registeredHtml.ContainsKey($rel)) {
    $violations += "[UNREGISTERED-HTML] $rel belum terdaftar di screen-registry.json (melanggar aturan Design-First)"
  }
}

# 2. Check UI Kit file & components
$uiKitFull = Join-Path $root ($registry.uiKitFile.Replace('/', '\'))
$uiKitNames = @{}
if (-not (Test-Path $uiKitFull)) {
  $violations += "[MISSING-UI-KIT] $($registry.uiKitFile) belum ada"
} else {
  $infoOut = & $figcraftCli info $uiKitFull 2>&1
  if ($LASTEXITCODE -ne 0) {
    $violations += "[INVALID-FIGCRAFT] $($registry.uiKitFile) gagal dibuka figcraft-cli: $infoOut"
  } else {
    $uiKitNames = Get-FigCraftFrameNames -FilePath $uiKitFull
    foreach ($comp in $registry.uiKitComponents) {
      if (-not $uiKitNames.ContainsKey($comp)) {
        $violations += "[MISSING-UI-COMPONENT] Komponen '$comp' belum ditemukan di $($registry.uiKitFile)"
      }
    }
  }
}

# 3. Check each registered screen
$fileCache = @{}
foreach ($s in $registry.screens) {
  $htmlFull = Join-Path $root ($s.html.Replace('/', '\'))
  if (-not (Test-Path $htmlFull)) {
    $violations += "[MISSING-HTML] $($s.id) -> $($s.html) tidak ditemukan"
  }

  $fcRel = $s.figcraftFile
  $fcFull = Join-Path $root ($fcRel.Replace('/', '\'))
  if (-not (Test-Path $fcFull)) {
    $violations += "[MISSING-FIGCRAFT] $($s.id) -> $fcRel belum dibuat"
    continue
  }

  if (-not $fileCache.ContainsKey($fcRel)) {
    $infoOut = & $figcraftCli info $fcFull 2>&1
    if ($LASTEXITCODE -ne 0) {
      $violations += "[INVALID-FIGCRAFT] $fcRel gagal dibuka figcraft-cli: $infoOut"
      $fileCache[$fcRel] = $null
      continue
    }
    $fileCache[$fcRel] = Get-FigCraftFrameNames -FilePath $fcFull
  }

  $names = $fileCache[$fcRel]
  if ($null -eq $names) { continue }

  foreach ($frame in $s.expectedFrames) {
    if (-not $names.ContainsKey($frame)) {
      $violations += "[MISSING-FRAME] $($s.id) -> Frame '$frame' belum ada di $fcRel"
    }
  }

  foreach ($comp in $s.usesComponents) {
    if ($uiKitNames.Count -gt 0 -and -not $uiKitNames.ContainsKey($comp)) {
      $violations += "[UNKNOWN-COMPONENT-REF] $($s.id) mereferensikan '$comp' yang tidak ada di $($registry.uiKitFile)"
    }
  }
}

Write-Host "=== ITB Cyber Clinic FigCraft <-> HTML Parity Gate ==="
Write-Host "Checked HTML files    : $($htmlFiles.Count)"
Write-Host "Checked Screen entries: $($registry.screens.Count)"
Write-Host "Checked UI components : $($registry.uiKitComponents.Count)"

if ($violations.Count -gt 0) {
  Write-Host "FAILED: Found $($violations.Count) parity gap(s):" -ForegroundColor Red
  foreach ($v in $violations) {
    Write-Host "  - $v" -ForegroundColor Yellow
  }
  exit 1
} else {
  Write-Host "PASSED: 0 parity gaps. 100% HTML preview synced with FigCraft & UI Kit!" -ForegroundColor Green
  exit 0
}
