# StoryEngine — serve on LAN (same Wi‑Fi / Ethernet). Stop with Ctrl+C.
$port = 8765
$root = $PSScriptRoot
Set-Location $root

Write-Host ""
Write-Host "  STORYENGINE — LAN server" -ForegroundColor Cyan
Write-Host "  Folder: $root"
Write-Host "  Port:   $port"
Write-Host ""

$addrs = @()
try {
  $addrs = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object { $_.PrefixOrigin -ne 'WellKnown' -and $_.IPAddress -notlike '169.254*' } |
    Select-Object -ExpandProperty IPAddress
} catch { }

if (-not $addrs -or $addrs.Count -eq 0) {
  try {
    $addrs = (Get-NetIPConfiguration | Where-Object { $_.IPv4DefaultGateway -ne $null }).IPv4Address.IPAddress
  } catch { }
}

Write-Host "  On this PC:    http://127.0.0.1:$port/"
Write-Host "                 http://localhost:$port/"
foreach ($ip in $addrs) {
  if ($ip -and $ip -ne '127.0.0.1') {
    Write-Host "  Other devices: http://${ip}:$port/" -ForegroundColor Green
  }
}
Write-Host ""
Write-Host "  Press Ctrl+C to stop." -ForegroundColor DarkGray
Write-Host ""

python -m http.server $port --bind 0.0.0.0 --directory $root
