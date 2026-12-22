# Renders the wide App Store artwork from wide.html into out/wide/.
#
#   powershell -ExecutionPolicy Bypass -File store\screenshots\render-wide.ps1
#   powershell -ExecutionPolicy Bypass -File store\screenshots\render-wide.ps1 -Guides
#
# Draws wide.html in headless Microsoft Edge (or Chrome) at half size with a
# device scale factor of 2, then redraws each image onto an opaque 24-bit
# canvas, because App Store Connect rejects artwork with an alpha channel.
# -Guides outlines the safe area, for checking only; do not upload those.

param(
  [switch]$Guides
)

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path

$browser = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) { throw 'Microsoft Edge or Google Chrome is required.' }

Add-Type -AssemblyName System.Drawing

$items = @(
  @{ View = 'header'; Name = 'header_3840x1646'; W = 3840; H = 1646 },
  @{ View = 'search'; Name = 'search_results_3840x2560'; W = 3840; H = 2560 }
)

$pageUrl = 'file:///' + ((Join-Path $here 'wide.html') -replace '\\', '/')
$browserProfile = Join-Path $env:TEMP 'briefbuilder-screenshots-browser'
$outDir = Join-Path $here 'out\wide'
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

foreach ($item in $items) {
  $suffix = if ($Guides) { '_guides' } else { '' }
  $tmp = Join-Path $outDir "$($item.Name)$suffix.render.png"
  $final = Join-Path $outDir "$($item.Name)$suffix.png"
  if (Test-Path $tmp) { Remove-Item $tmp }

  $query = "?v=$($item.View)"
  if ($Guides) { $query += '&guides=1' }

  $browserArgs = @(
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=2',
    "--user-data-dir=$browserProfile",
    '--virtual-time-budget=5000',
    "--window-size=$($item.W / 2),$($item.H / 2)",
    "--screenshot=$tmp",
    "$pageUrl$query"
  )
  $proc = Start-Process -FilePath $browser -ArgumentList $browserArgs -Wait -PassThru -WindowStyle Hidden
  if (-not (Test-Path $tmp)) { throw "The browser did not write $($item.Name); exit code $($proc.ExitCode)." }

  # Redraw onto an opaque 24-bit RGB bitmap at the exact size, so the PNG has
  # no alpha channel even if the browser wrote one.
  $src = [System.Drawing.Image]::FromFile($tmp)
  try {
    if ($src.Width -ne $item.W -or $src.Height -ne $item.H) {
      Write-Warning "$($item.Name): browser wrote $($src.Width) x $($src.Height), scaling to $($item.W) x $($item.H)."
    }
    $bmp = New-Object System.Drawing.Bitmap $item.W, $item.H, ([System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($src, 0, 0, $item.W, $item.H)
    $g.Dispose()
  } finally {
    $src.Dispose()
  }
  $bmp.Save($final, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
  Remove-Item $tmp

  "{0} -> {1}" -f $item.Name, $final
}
