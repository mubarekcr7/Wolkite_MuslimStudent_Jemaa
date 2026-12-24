param(
    [ValidateRange(1, 65535)]
    [int]$Port = 3000
)

$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$runtimeDir = Join-Path $projectRoot 'node_modules\.cache\wolkitejema-devserver'
$healthUrl = "http://127.0.0.1:$Port/api/health"
$runId = [guid]::NewGuid().ToString('N')
$stdoutLog = Join-Path $runtimeDir "stdout-$Port-$runId.log"
$stderrLog = Join-Path $runtimeDir "stderr-$Port-$runId.log"
$pidPath = Join-Path $runtimeDir "server-$Port.pid"

New-Item -ItemType Directory -Path $runtimeDir -Force | Out-Null

function Test-LocalHealth {
    $body = & curl.exe --noproxy '*' --silent --fail --max-time 3 $healthUrl
    return ($LASTEXITCODE -eq 0 -and ($body -join '') -match '"status"\s*:\s*"ok"')
}

# Reuse an already healthy server; do not create a duplicate listener.
if (Test-LocalHealth) {
    Write-Output "Development server is already healthy at $healthUrl."
    exit 0
}

$listener = netstat -ano | Where-Object {
    $_ -match ("^\s*TCP\s+\S+:{0}\s+\S+\s+LISTENING\s+\d+\s*$" -f $Port)
} | Select-Object -First 1
if ($listener) {
    throw "Port $Port already has a listener but the health check failed. No second server was started. Listener: $listener"
}

$tsxCli = Join-Path $projectRoot 'node_modules\tsx\dist\cli.mjs'
$entry = Join-Path $projectRoot 'server\_core\index.ts'
if (-not (Test-Path $tsxCli)) { throw "Local tsx CLI not found: $tsxCli" }
if (-not (Test-Path $entry)) { throw "Server entry point not found: $entry" }
$nodePath = (Get-Command node.exe -ErrorAction Stop).Source
$arguments = '"{0}" watch "{1}"' -f $tsxCli, $entry

$previousNodeEnv = $env:NODE_ENV
$previousPort = $env:PORT
try {
    $env:NODE_ENV = 'development'
    $env:PORT = [string]$Port
    $serverProcess = Start-Process -FilePath $nodePath -ArgumentList $arguments `
        -WorkingDirectory $projectRoot -WindowStyle Hidden `
        -RedirectStandardOutput $stdoutLog -RedirectStandardError $stderrLog -PassThru
} finally {
    if ($null -ne $previousNodeEnv) { $env:NODE_ENV = $previousNodeEnv } else { Remove-Item Env:NODE_ENV -ErrorAction SilentlyContinue }
    if ($null -ne $previousPort) { $env:PORT = $previousPort } else { Remove-Item Env:PORT -ErrorAction SilentlyContinue }
}

Set-Content -Path $pidPath -Value $serverProcess.Id -Encoding ASCII
Write-Output "Detached development server process started (PID $($serverProcess.Id)) on port $Port."

for ($attempt = 0; $attempt -lt 60; $attempt++) {
    if ($serverProcess.HasExited) { break }
    if (Test-LocalHealth) {
        Write-Output "Backend health check passed at $healthUrl."
        Write-Output "Logs: $stdoutLog and $stderrLog"
        exit 0
    }
    Start-Sleep -Seconds 1
}

if ($serverProcess.HasExited) {
    Write-Output "The launcher exited with code $($serverProcess.ExitCode)."
} else {
    Write-Output "The background process is still running, but health was not confirmed at $healthUrl."
}
Write-Output "Logs: $stdoutLog and $stderrLog"
if (Test-Path $stdoutLog) { Write-Output '--- stdout ---'; Get-Content $stdoutLog -Tail 30 }
if (Test-Path $stderrLog) { Write-Output '--- stderr ---'; Get-Content $stderrLog -Tail 30 }
exit 1
