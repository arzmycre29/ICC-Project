<#
.SYNOPSIS
  ITB Cyber Clinic — Automated Design System Token Audit
.DESCRIPTION
  Verifies that 04-html-preview CSS & HTML strictly adhere to DESIGN.md & tokens.json:
  1. Zero hardcoded #HEX colors outside tokens.css
  2. Zero raw font-size values outside var(--text-*) or inherit
  3. Zero raw font-weight numbers outside var(--weight-*) or inherit
  4. Zero unauthorized font-family values outside var(--font-heading), var(--font-body), inherit
  5. Every HTML page imports the exact Google Fonts (Inter + Poppins) and css/tokens.css
#>

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$cssFiles = @(
  (Join-Path $root '04-html-preview\css\base.css'),
  (Join-Path $root '04-html-preview\css\components.css'),
  (Join-Path $root '04-html-preview\css\pages.css')
)
$htmlFiles = Get-ChildItem (Join-Path $root '04-html-preview\*.html')

$violations = @()

foreach ($file in $cssFiles) {
  $rel = $file.Replace($root + '\', '')
  $lines = Get-Content $file -Encoding UTF8
  for ($i = 0; $i -lt $lines.Count; $i++) {
    $line = $lines[$i]
    $lineNo = $i + 1
    # Strip CSS comments on single line
    $clean = [regex]::Replace($line, '/\*.*?\*/', '')

    # 1. Hardcoded hex colors
    $hexMatches = [regex]::Matches($clean, '#[0-9A-Fa-f]{3,8}\b')
    foreach ($m in $hexMatches) {
      $violations += "[HEX] $rel`:$lineNo -> $($m.Value)"
    }

    # 2. Raw font-size
    $fsMatch = [regex]::Match($clean, 'font-size\s*:\s*([^;]+)')
    if ($fsMatch.Success) {
      $val = $fsMatch.Groups[1].Value.Trim()
      if ($val -notmatch '^var\(--text-(2xs|xs|sm|md|base|lg|xl|2xl|display)\)(\s*!important)?$' -and $val -ne 'inherit') {
        $violations += "[FONT-SIZE] $rel`:$lineNo -> $val"
      }
    }

    # 3. Raw font-weight
    $fwMatch = [regex]::Match($clean, 'font-weight\s*:\s*([^;]+)')
    if ($fwMatch.Success) {
      $val = $fwMatch.Groups[1].Value.Trim()
      if ($val -notmatch '^var\(--weight-(regular|medium|semibold|bold|extrabold)\)(\s*!important)?$' -and $val -ne 'inherit') {
        $violations += "[FONT-WEIGHT] $rel`:$lineNo -> $val"
      }
    }

    # 4. Unauthorized font-family
    $ffMatch = [regex]::Match($clean, 'font-family\s*:\s*([^;]+)')
    if ($ffMatch.Success) {
      $val = $ffMatch.Groups[1].Value.Trim()
      if ($val -notmatch '^var\(--font-(heading|body)\)$' -and $val -ne 'inherit') {
        $violations += "[FONT-FAMILY] $rel`:$lineNo -> $val"
      }
    }
  }
}

$expectedFontImport = 'fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap'
foreach ($h in $htmlFiles) {
  $rel = $h.FullName.Replace($root + '\', '')
  $content = Get-Content $h.FullName -Raw -Encoding UTF8
  if ($content -notmatch [regex]::Escape($expectedFontImport)) {
    $violations += "[HTML-FONTS] $rel -> Missing or mismatched Google Fonts import"
  }
  if ($content -notmatch 'css/tokens\.css') {
    $violations += "[HTML-TOKENS] $rel -> Missing css/tokens.css stylesheet link"
  }
}

Write-Host "=== ITB Cyber Clinic Design Token Audit ==="
Write-Host "Checked CSS files : $($cssFiles.Count)"
Write-Host "Checked HTML files: $($htmlFiles.Count)"

if ($violations.Count -gt 0) {
  Write-Host "FAILED: Found $($violations.Count) violation(s):" -ForegroundColor Red
  foreach ($v in $violations) {
    Write-Host "  - $v" -ForegroundColor Yellow
  }
  exit 1
} else {
  Write-Host "PASSED: 0 violations. All CSS & HTML files are 100% synced with DESIGN.md!" -ForegroundColor Green
  exit 0
}
