<#
.SYNOPSIS
  ITB Cyber Clinic — 1-Click Design Handoff & Sync Pipeline
.DESCRIPTION
  Menjalankan seluruh pipeline sinkronisasi FigCraft -> Handoff PNG -> Parity Gate -> CSS Token Audit:
  1. sync-figcraft.py (kunci token warna, tipografi 9 skala, dan schema FigCraft)
  2. Render PNG board untuk setiap file .figcraft modular ke 05-handoff-exports/
  3. Generate 05-handoff-exports/INDEX.md (peta master cross-reference untuk Fullstack Dev)
  4. check-parity.ps1 (pastikan 100% HTML <-> FigCraft sinkron)
  5. audit-tokens.ps1 (pastikan 0 pelanggaran token CSS/HTML)
#>

param(
  [switch]$SkipRender
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$figcraftCli = 'D:\ArtCraft\FigCraft\figcraft-cli.exe'
$exportDir = Join-Path $root '05-handoff-exports'
$registryPath = Join-Path $root '00-design-system\screen-registry.json'

New-Item -ItemType Directory -Force -Path $exportDir | Out-Null

Write-Host "`n[1/5] Menjalankan sync-figcraft.py (kunci token & schema)..." -ForegroundColor Cyan
python (Join-Path $root '00-design-system\sync-figcraft.py')
if ($LASTEXITCODE -ne 0) { exit 1 }

$registry = Get-Content $registryPath -Raw -Encoding UTF8 | ConvertFrom-Json

# Collect unique modular figcraft files
$fcFiles = New-Object System.Collections.Generic.List[string]
$fcFiles.Add($registry.uiKitFile)
foreach ($s in $registry.screens) {
  if (-not $fcFiles.Contains($s.figcraftFile)) {
    $fcFiles.Add($s.figcraftFile)
  }
}

if (-not $SkipRender) {
  Write-Host "`n[2/5] Merender visual board PNG ke 05-handoff-exports/..." -ForegroundColor Cyan
  foreach ($rel in $fcFiles) {
    $full = Join-Path $root ($rel.Replace('/', '\'))
    if (-not (Test-Path $full)) {
      Write-Host "  [SKIP] Belum ada: $rel" -ForegroundColor Yellow
      continue
    }
    $slug = [System.IO.Path]::GetFileNameWithoutExtension($full)
    $outSub = Join-Path $exportDir $slug
    New-Item -ItemType Directory -Force -Path $outSub | Out-Null

    $pngPath = Join-Path $outSub ($slug + '-board.png')
    Write-Host "  Rendering $rel -> 05-handoff-exports/$slug/$slug-board.png"
    if ($slug -eq 'itb-cyber-clinic-master') {
      & $figcraftCli render $full --page "01 — Landing Page (/)" -o $pngPath --scale 0.5 2>&1 | Out-Null
    } else {
      & $figcraftCli render $full -o $pngPath --scale 1 2>&1 | Out-Null
    }
    if ($LASTEXITCODE -ne 0) {
      Write-Host "  [WARN] Render gagal untuk $rel (cek manual)" -ForegroundColor Yellow
    }
  }
} else {
  Write-Host "`n[2/5] Render dilewati (-SkipRender)." -ForegroundColor DarkGray
}

Write-Host "`n[3/5] Membangun 05-handoff-exports/INDEX.md (Peta Master Developer Handoff)..." -ForegroundColor Cyan
$lines = New-Object System.Collections.Generic.List[string]
$lines.Add("# ITB Cyber Clinic — Developer Handoff Index (Auto-Generated)")
$lines.Add("")
$lines.Add("> **Single Source of Truth:** [DESIGN.md](../DESIGN.md) · [tokens.json](../00-design-system/tokens.json) · [master-data.json](../00-design-system/master-data.json) · [screen-registry.json](../00-design-system/screen-registry.json)")
$lines.Add("> **Live Interactive Preview:** Buka [04-html-preview/index.html](../04-html-preview/index.html) (gunakan Floating Role Switcher di kanan bawah untuk cek 6 Role).")
$lines.Add("")
$lines.Add("## 1. Master UI Kit")
$lines.Add("- **File FigCraft:** [itb-cyber-clinic-master.figcraft](../01-figcraft-files/itb-cyber-clinic-master.figcraft) *(Page `00 UI Kit`)*")
$lines.Add("- **Board Preview:** [00-ui-kit-board.png](00-ui-kit/00-ui-kit-board.png)")
$lines.Add("- **Komponen Resmi (`UI-*`):** " + (($registry.uiKitComponents | ForEach-Object { "``$_``" }) -join ", "))
$lines.Add("")
$lines.Add("## 2. Peta Halaman & Cross-Reference per Modul / Role")
$lines.Add("")
$lines.Add("| Modul / Screen | Route | Role | File FigCraft | Board PNG | HTML Preview | Komponen UI Kit |")
$lines.Add("| :--- | :--- | :--- | :--- | :--- | :--- | :--- |")
foreach ($s in $registry.screens) {
  $slug = [System.IO.Path]::GetFileNameWithoutExtension($s.figcraftFile)
  $fcLink = "[$slug.figcraft](../$($s.figcraftFile))"
  $pngLink = "[Preview]($slug/$slug-board.png)"
  $htmlName = [System.IO.Path]::GetFileName($s.html)
  $htmlLink = "[$htmlName](../$($s.html))"
  $rolesStr = ($s.roles -join ", ")
  $compsStr = (($s.usesComponents | ForEach-Object { "``$_``" }) -join ", ")
  $lines.Add("| **$($s.title)** | ``$($s.route)`` | $rolesStr | $fcLink | $pngLink | $htmlLink | $compsStr |")
}
$lines.Add("")
$lines.Add("## 3. Cara Update Handoff (Untuk UI/UX Designer)")
$lines.Add('```powershell')
$lines.Add('powershell -ExecutionPolicy Bypass -File "00-design-system/handoff-sync.ps1"')
$lines.Add('```')

Set-Content -Path (Join-Path $exportDir 'INDEX.md') -Value ($lines -join "`r`n") -Encoding UTF8

Write-Host "`n[4/5] Menjalankan check-parity.ps1 (FigCraft <-> HTML Parity Gate)..." -ForegroundColor Cyan
powershell -ExecutionPolicy Bypass -File (Join-Path $root '00-design-system\check-parity.ps1')
$parityExit = $LASTEXITCODE

Write-Host "`n[5/5] Menjalankan audit-tokens.ps1 (CSS & HTML Design Token Audit)..." -ForegroundColor Cyan
powershell -ExecutionPolicy Bypass -File (Join-Path $root '00-design-system\audit-tokens.ps1')
$auditExit = $LASTEXITCODE

if ($parityExit -ne 0 -or $auditExit -ne 0) {
  Write-Host "`nHandoff sync selesai dengan temuan. Perbaiki error di atas sebelum commit/push." -ForegroundColor Red
  exit 1
}

Write-Host "`nALL GREEN! FigCraft, Handoff PNG, INDEX.md, dan 04-html-preview siap di-push ke GitHub." -ForegroundColor Green
exit 0
