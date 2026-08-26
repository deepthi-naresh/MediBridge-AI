$ErrorActionPreference = "Stop"
$destDir = "C:\Users\deept\node-bin"
if (!(Test-Path $destDir)) { New-Item -ItemType Directory -Path $destDir -Force }
$zipPath = "$destDir\node_full.zip"
$extractPath = "$destDir\node_extracted"

Write-Output "Downloading Node.js..."
$wc = New-Object System.Net.WebClient
$wc.DownloadFile("https://nodejs.org/dist/v20.18.0/node-v20.18.0-win-x64.zip", $zipPath)
$size = (Get-Item $zipPath).Length
Write-Output "Downloaded size: $size bytes"

Write-Output "Extracting Node.js..."
Add-Type -AssemblyName System.IO.Compression.FileSystem
if (Test-Path $extractPath) { Remove-Item -Recurse -Force $extractPath }
[System.IO.Compression.ZipFile]::ExtractToDirectory($zipPath, $extractPath)

$binDir = (Get-ChildItem $extractPath -Directory | Select-Object -First 1).FullName
Write-Output "Node extracted to: $binDir"

# Test node and npm
$nodeExe = "$binDir\node.exe"
$npmCmd = "$binDir\npm.cmd"

& $nodeExe -v
& $npmCmd -v
Write-Output "SUCCESS: Node & NPM configured!"
