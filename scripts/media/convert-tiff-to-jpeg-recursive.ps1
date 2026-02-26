[CmdletBinding(SupportsShouldProcess = $true)]
param(
    [Parameter(Mandatory = $true, Position = 0)]
    [string]$RootPath,

    [ValidateRange(1, 100)]
    [int]$Quality = 88
)

$ErrorActionPreference = 'Stop'

if (-not (Get-Command magick -ErrorAction SilentlyContinue)) {
    throw "ImageMagick 'magick' was not found on PATH."
}

$resolvedRoot = (Resolve-Path -LiteralPath $RootPath).Path
if (-not (Test-Path -LiteralPath $resolvedRoot -PathType Container)) {
    throw "Root path is not a directory: $resolvedRoot"
}

$tiffFiles = Get-ChildItem -LiteralPath $resolvedRoot -Recurse -File -ErrorAction SilentlyContinue |
    Where-Object {
        $ext = $_.Extension.ToLowerInvariant()
        $ext -eq '.tif' -or $ext -eq '.tiff'
    }

$converted = 0
$skipped = 0
$failed = 0

foreach ($file in $tiffFiles) {
    $targetJpg = Join-Path -Path $file.DirectoryName -ChildPath ($file.BaseName + '.jpg')
    $targetJpeg = Join-Path -Path $file.DirectoryName -ChildPath ($file.BaseName + '.jpeg')

    if ((Test-Path -LiteralPath $targetJpg) -or (Test-Path -LiteralPath $targetJpeg)) {
        Write-Host "Skip (already exists): $($file.FullName)"
        $skipped++
        continue
    }

    if (-not $PSCmdlet.ShouldProcess($file.FullName, "Convert to JPEG")) {
        continue
    }

    $args = @(
        $file.FullName
        '-auto-orient'
        '-colorspace'
        'sRGB'
        '-strip'
        '-quality'
        "$Quality"
        '-interlace'
        'Plane'
        $targetJpg
    )

    & magick @args

    if ($LASTEXITCODE -eq 0 -and (Test-Path -LiteralPath $targetJpg)) {
        Write-Host "Converted: $($file.FullName) -> $targetJpg"
        $converted++
    }
    else {
        Write-Warning "Failed: $($file.FullName)"
        $failed++
    }
}

Write-Host ""
Write-Host "Summary"
Write-Host "Converted: $converted"
Write-Host "Skipped:   $skipped"
Write-Host "Failed:    $failed"
