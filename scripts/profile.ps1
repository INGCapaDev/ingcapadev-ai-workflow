#Requires -Version 7.0
[CmdletBinding()]
param(
    [Parameter(Position = 0)]
    [string]$Name = 'list'
)

$ErrorActionPreference = 'Stop'
$utf8 = [Text.UTF8Encoding]::new($false)
$profilesPath = Join-Path $PSScriptRoot 'profiles.json'
$configPath = Join-Path (Split-Path $PSScriptRoot -Parent) 'opencode.json'

if (-not (Test-Path -LiteralPath $profilesPath -PathType Leaf)) {
    throw "Missing profiles file: $profilesPath"
}
if (-not (Test-Path -LiteralPath $configPath -PathType Leaf)) {
    throw "Missing OpenCode config: $configPath"
}

$configItem = Get-Item -LiteralPath $configPath -Force
if ($configItem.LinkType -eq 'SymbolicLink') {
    $target = @($configItem.Target)[0]
    if (-not [IO.Path]::IsPathRooted($target)) {
        $target = Join-Path (Split-Path $configPath -Parent) $target
    }
    $configPath = [IO.Path]::GetFullPath($target)
}

$profiles = Get-Content -LiteralPath $profilesPath -Raw | ConvertFrom-Json -AsHashtable
if ($profiles.kind -ne 'ingcapadev.opencode-profiles' -or $profiles.version -ne 1 -or $profiles.profiles -isnot [System.Collections.IDictionary]) {
    throw "Unsupported profiles file: $profilesPath"
}

$available = @($profiles.profiles.Keys | Sort-Object)
$isList = $Name -in @('list', '-list', '--list', '-l', '')
if ($isList) {
    $active = [string]$profiles.active
    Write-Host "Active profile: $active"
    foreach ($profileName in $available) {
        $route = $profiles.profiles[$profileName]
        $marker = if ($profileName -eq $active) { '*' } else { ' ' }
        Write-Host ("{0} {1,-7} orchestrator={2} worker={3}" -f $marker, $profileName, $route['ingcapa-dev-orchestrator'], $route['capa-worker'])
    }
    Write-Host "Usage: $($MyInvocation.MyCommand.Path) <openai|go|mixed>"
    return
}

if (-not $profiles.profiles.ContainsKey($Name)) {
    throw "Unknown profile '$Name'. Available: $($available -join ', ')"
}

$config = Get-Content -LiteralPath $configPath -Raw | ConvertFrom-Json -AsHashtable
if ($config.agents -isnot [System.Collections.IDictionary]) {
    throw "OpenCode config has no agents map: $configPath"
}

$routing = $profiles.profiles[$Name]
foreach ($agentName in $config.agents.Keys) {
    if (-not $routing.ContainsKey($agentName)) {
        throw "Profile '$Name' does not define a model for agent '$agentName'."
    }
}
foreach ($agentName in $routing.Keys) {
    if (-not $config.agents.ContainsKey($agentName)) {
        throw "Profile '$Name' references unknown agent '$agentName'."
    }
}

foreach ($agentName in $config.agents.Keys) {
    $config.agents[$agentName].model = [string]$routing[$agentName]
}
$profiles.active = $Name

$configJson = ($config | ConvertTo-Json -Depth 100) + "`n"
$profilesJson = ($profiles | ConvertTo-Json -Depth 100) + "`n"
[IO.File]::WriteAllText($configPath, $configJson, $utf8)
[IO.File]::WriteAllText($profilesPath, $profilesJson, $utf8)
Write-Host "Applied OpenCode profile '$Name' to $configPath"

$opencode = Get-Command opencode -ErrorAction SilentlyContinue
if ($opencode) {
    try {
        & $opencode.Source reload | Out-Null
        if ($LASTEXITCODE -eq 0) {
            Write-Host 'OpenCode configuration reloaded.'
        } else {
            Write-Warning "Profile written; run 'opencode reload' if the running server does not pick it up."
        }
    } catch {
        Write-Warning "Profile written; run 'opencode reload' if the running server does not pick it up: $($_.Exception.Message)"
    }
}
