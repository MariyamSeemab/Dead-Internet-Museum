# Copy and rename images from dataset to gallery
# Run from repo root or scripts/ - paths resolve relative to repo root.
$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
$sourceDir = Join-Path $repoRoot "data\dead_internet_tech_dataset_exact\dead_internet_tech_dataset\public\images"
$destDir = Join-Path $repoRoot "public\images"

Write-Host "Copying images from dataset to gallery..." -ForegroundColor Cyan
Write-Host "Source: $sourceDir" -ForegroundColor Gray
Write-Host "Destination: $destDir" -ForegroundColor Gray
Write-Host ""

# Create destination if it doesn't exist
if (-not (Test-Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir -Force | Out-Null
}

# Map source filenames to destination filenames
$count = 0
for ($i = 1; $i -le 100; $i++) {
    $sourceNum = "{0:D3}" -f $i
    $destNum = if ($i -le 9) { "0$i" } else { "$i" }
    
    # Find source file (they all end in .jpg)
    $sourceFile = Get-ChildItem -Path $sourceDir -Filter "${sourceNum}_*.jpg" | Select-Object -First 1
    
    if ($sourceFile) {
        $destExt = if ($i -le 9) { "jpg" } else { "jpeg" }
        $destFile = "${destNum}.${destExt}"
        
        Copy-Item -Path $sourceFile.FullName -Destination "$destDir\$destFile" -Force
        $count++
        
        if ($count % 10 -eq 0) {
            Write-Host "Copied $count/100 images..." -ForegroundColor Green
        }
    } else {
        Write-Host "Missing: ${sourceNum}_*.jpg" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Done! Copied $count images to $destDir" -ForegroundColor Green
Write-Host "Your gallery now has real technology images!" -ForegroundColor Cyan
