# LacquerMusic local preview server (no Node / Python needed)
# Usage: put this file next to the "app" folder, then run:
#   powershell -ExecutionPolicy Bypass -File .\preview-server.ps1
# Open http://localhost:4310

$ErrorActionPreference = 'Stop'
$port = 4310
$root = Join-Path $PSScriptRoot 'app'

if (-not (Test-Path (Join-Path $root 'index.html'))) {
  Write-Host "ERROR: app\index.html not found under $root" -ForegroundColor Red
  Write-Host "Put this script in the project root (the folder that contains 'app')."
  Read-Host "Press Enter to exit"
  exit 1
}

$mime = @{
  '.html' = 'text/html; charset=utf-8'
  '.htm'  = 'text/html; charset=utf-8'
  '.js'   = 'text/javascript; charset=utf-8'
  '.mjs'  = 'text/javascript; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.webp' = 'image/webp'
  '.ico'  = 'image/x-icon'
  '.wav'  = 'audio/wav'
  '.mp3'  = 'audio/mpeg'
  '.ogg'  = 'audio/ogg'
  '.m4a'  = 'audio/mp4'
  '.flac' = 'audio/flac'
  '.woff2' = 'font/woff2'
  '.txt'  = 'text/plain; charset=utf-8'
  '.md'   = 'text/plain; charset=utf-8'
}

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, [int]$port)
$listener.Start()

Write-Host ""
Write-Host "LacquerMusic preview:  http://localhost:$port" -ForegroundColor Green
Write-Host "root: $root"
Write-Host "Press Ctrl+C to stop."
Write-Host ""

while ($true) {
  $client = $listener.AcceptTcpClient()
  try {
    $client.NoDelay = $true
    $stream = $client.GetStream()

    # --- read request line + headers (byte by byte, no buffering pitfalls) ---
    $sb = [System.Text.StringBuilder]::new()
    $buf = [byte[]]::new(1)
    $headerEnd = $false
    $guard = 0
    while (-not $headerEnd -and $guard -lt 20000) {
      $n = $stream.Read($buf, 0, 1)
      if ($n -le 0) { break }
      [void]$sb.Append([char]$buf[0])
      $guard++
      $len = $sb.Length
      if ($len -ge 4 -and $sb[$len-4] -eq "`r" -and $sb[$len-3] -eq "`n" -and $sb[$len-2] -eq "`r" -and $sb[$len-1] -eq "`n") { $headerEnd = $true }
    }
    $head = $sb.ToString()
    $firstLine = ($head -split "`r`n")[0]
    $parts = $firstLine -split ' '
    $method = if ($parts.Count -ge 1) { $parts[0] } else { 'GET' }
    $rawUrl = if ($parts.Count -ge 2) { $parts[1] } else { '/' }

    $path = $rawUrl.Split('?')[0]
    $path = [System.Uri]::UnescapeDataString($path)
    if ($path -eq '/' -or $path -eq '') { $path = '/index.html' }
    $path = $path.Replace('/', '\')
    $full = [System.IO.Path]::GetFullPath((Join-Path $root $path.TrimStart('\')))

    $status = '200 OK'
    $body = $null
    $ctype = 'application/octet-stream'

    if (-not $full.StartsWith([System.IO.Path]::GetFullPath($root))) {
      $status = '403 Forbidden'
      $body = [System.Text.Encoding]::UTF8.GetBytes('403')
      $ctype = 'text/plain; charset=utf-8'
    }
    elseif (-not (Test-Path -LiteralPath $full -PathType Leaf)) {
      $status = '404 Not Found'
      $body = [System.Text.Encoding]::UTF8.GetBytes('404 ' + $rawUrl)
      $ctype = 'text/plain; charset=utf-8'
    }
    else {
      $body = [System.IO.File]::ReadAllBytes($full)
      $ext = [System.IO.Path]::GetExtension($full).ToLower()
      if ($mime.ContainsKey($ext)) { $ctype = $mime[$ext] }
    }

    $hdr = "HTTP/1.1 $status`r`nContent-Type: $ctype`r`nContent-Length: $($body.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
    $hbytes = [System.Text.Encoding]::ASCII.GetBytes($hdr)

    if ($method -ne 'HEAD') {
      $stream.Write($hbytes, 0, $hbytes.Length)
      $stream.Write($body, 0, $body.Length)
    }
    else {
      $stream.Write($hbytes, 0, $hbytes.Length)
    }
    $stream.Flush()
    if ($status -ne '200 OK') {
      Write-Host ("{0} {1}" -f $status, $rawUrl) -ForegroundColor DarkYellow
    }
  }
  catch {
    Write-Host ("ERR  " + $_.Exception.Message) -ForegroundColor DarkYellow
  }
  finally {
    try { $client.Close() } catch {}
  }
}
