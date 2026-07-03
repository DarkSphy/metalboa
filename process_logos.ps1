Add-Type -AssemblyName System.Drawing

$tempDir = "C:\Users\User\.gemini\antigravity\brain\tempmediaStorage"
$files = Get-ChildItem -Path $tempDir -Include *.jpg, *.png -Recurse

$outDir = "C:\Users\User\.gemini\antigravity\scratch\metalboa\src\assets\clients"
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Force -Path $outDir }

foreach ($file in $files) {
    Write-Host "Processing $($file.FullName)"
    $img = [System.Drawing.Image]::FromFile($file.FullName)
    $w = $img.Width
    $h = $img.Height
    
    if ($w -gt ($h * 1.5) -and $w -gt 800) {
        Write-Host "Detected grid!"
        $cw = [Math]::Floor($w / 5)
        $ch = [Math]::Floor($h / 3)
        $count = 1
        
        for ($row = 0; $row -lt 3; $row++) {
            for ($col = 0; $col -lt 5; $col++) {
                $left = $col * $cw
                $top = $row * $ch
                # Crop a bit to remove blue border (4% margin)
                $marginX = [Math]::Floor($cw * 0.05)
                $marginY = [Math]::Floor($ch * 0.05)
                
                $finalW = $cw - ($marginX * 2)
                $finalH = $ch - ($marginY * 2)
                
                $bmp = New-Object System.Drawing.Bitmap($finalW, $finalH)
                $g = [System.Drawing.Graphics]::FromImage($bmp)
                $g.Clear([System.Drawing.Color]::White)
                
                $rect = New-Object System.Drawing.Rectangle(0, 0, $finalW, $finalH)
                $srcRect = New-Object System.Drawing.Rectangle($left + $marginX, $top + $marginY, $finalW, $finalH)
                $g.DrawImage($img, $rect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
                $g.Dispose()
                
                $outFile = Join-Path $outDir "client_$count.jpg"
                $bmp.Save($outFile, [System.Drawing.Imaging.ImageFormat]::Jpeg)
                $bmp.Dispose()
                $count++
            }
        }
    } else {
        Write-Host "Detected single logo!"
        $name = $file.BaseName
        $outFile = Join-Path $outDir "logo_$name.jpg"
        $img.Save($outFile, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    }
    $img.Dispose()
}
