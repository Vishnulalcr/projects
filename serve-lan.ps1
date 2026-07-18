# StoryEngine — serve on LAN (same Wi-Fi / Ethernet). Stop with Ctrl+C.
# Port 8788 matches package.json "npm start" (primary). Use npm run start:9978 for a second local instance.
$port = 8788
$root = $PSScriptRoot
Set-Location $root

Write-Host ""
Write-Host "  STORYENGINE -- LAN server" -ForegroundColor Cyan
Write-Host ("  Folder: {0}" -f $root)
Write-Host ("  Port:   {0}" -f $port)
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

Write-Host ("  On this PC:    http://localhost:{0}/" -f $port)
foreach ($ip in $addrs) {
  if ($ip -and $ip -ne '127.0.0.1') {
    Write-Host ("  Other devices: http://{0}:{1}/" -f $ip, $port) -ForegroundColor Green
  }
}
Write-Host ""
Write-Host '  Press Ctrl+C to stop.' -ForegroundColor DarkGray
Write-Host ""

npx --yes http-server . -p $port -a 0.0.0.0 -c-1
