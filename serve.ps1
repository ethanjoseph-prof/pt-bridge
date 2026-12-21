# Serves PT Bridge on this computer only. Needs nothing installed. Stop with Ctrl+C.
param([int]$Port = 8080, [string]$Root = $PSScriptRoot)
$ErrorActionPreference = 'Stop'
$Root = (Resolve-Path -LiteralPath $Root).Path.TrimEnd('\')
$types = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'
  '.svg'='image/svg+xml'; '.webp'='image/webp'; '.mp4'='video/mp4'; '.json'='application/json; charset=utf-8'; '.cjs'='text/plain; charset=utf-8'; '.ts'='text/plain; charset=utf-8' }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "PT Bridge  -> http://localhost:$Port/"
Write-Host "Tests      -> http://localhost:$Port/tests/"
try {
  while ($listener.IsListening) {
    $pending = $listener.GetContextAsync()
    while (-not $pending.Wait(250)) { }   # short waits keep Ctrl+C responsive
    $context = $pending.Result
    $request = $context.Request; $response = $context.Response
    try {
      $relative = [Uri]::UnescapeDataString($request.Url.AbsolutePath).TrimStart('/').Replace('/', '\')
      if ($relative -eq '') { $relative = 'index.html' }
      $path = [IO.Path]::GetFullPath((Join-Path $Root $relative))
      if ($relative.EndsWith('\')) { $path = Join-Path $path 'index.html' }
      if (-not $path.StartsWith("$Root\", [StringComparison]::OrdinalIgnoreCase) -or -not [IO.File]::Exists($path)) { $response.StatusCode = 404; continue }
      $type = $types[[IO.Path]::GetExtension($path).ToLower()]
      if (-not $type) { $type = 'application/octet-stream' }
      $response.ContentType = $type
      $response.Headers['Cache-Control'] = 'no-store'
      $response.Headers['Accept-Ranges'] = 'bytes'
      $bytes = [IO.File]::ReadAllBytes($path); $from = 0; $to = $bytes.Length - 1
      if ("$($request.Headers['Range'])" -match '^bytes=(\d+)-(\d*)$' -and [int]$Matches[1] -lt $bytes.Length) {
        $from = [int]$Matches[1]
        if ($Matches[2]) { $to = [Math]::Min([int]$Matches[2], $to) }
        $response.StatusCode = 206
        $response.Headers['Content-Range'] = "bytes $from-$to/$($bytes.Length)"
      }
      $response.ContentLength64 = $to - $from + 1
      if ($request.HttpMethod -ne 'HEAD') { $response.OutputStream.Write($bytes, $from, $to - $from + 1) }
    } catch { Write-Host "Request failed: $($_.Exception.Message)" }
    finally { try { $response.Close() } catch { } }
  }
} finally { $listener.Close() }
