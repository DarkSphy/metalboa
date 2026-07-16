$html = Invoke-WebRequest -Uri "https://postimg.cc/F1L9zs7H" -UseBasicParsing
if ($html.Content -match '<meta property="og:image" content="(.*?)"') {
    $imgUrl = $matches[1]
    Write-Host "Downloading $imgUrl"
    Invoke-WebRequest -Uri $imgUrl -OutFile "public\etapas.jpg"
} else {
    Write-Host "No image found."
}
