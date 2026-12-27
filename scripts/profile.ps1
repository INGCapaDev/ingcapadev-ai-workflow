#Requires -Version 7.0
using namespace Newtonsoft.Json
using namespace Newtonsoft.Json.Linq
using namespace System.IO

[CmdletBinding()]
param(
    [Parameter(Position = 0)]
    [string]$Name = 'list'
)

$ErrorActionPreference = 'Stop'
$utf8 = [Text.UTF8Encoding]::new($false, $true)

function Resolve-ProfileFile([string]$Path) {
    $seen = [Collections.Generic.HashSet[string]]::new()
    while ($seen.Add($Path)) {
        $item = Get-Item -LiteralPath $Path -Force
        if ($item.LinkType -ne 'SymbolicLink') {
            if ($item.PSIsContainer) { throw "Expected a file: $Path" }
            return $item.FullName
        }
        $Path = [Path]::GetFullPath($item.Target, $item.DirectoryName)
    }
    throw "Circular symbolic link: $Path"
}

function Read-ProfileJson([byte[]]$Bytes) {
    $text = $utf8.GetString($Bytes).TrimStart([char]0xFEFF)
    $reader = [JsonTextReader]::new([StringReader]::new($text))
    try {
        $reader.DateParseHandling = 'None'
        $settings = [JsonLoadSettings]::new()
        $settings.DuplicatePropertyNameHandling = 'Error'
        $document = [JObject]::Load($reader, $settings)
        if ($reader.Read()) { throw 'Unexpected content after JSON object.' }
        return ,$document
    } finally {
        $reader.Close()
    }
}

function Publish-ProfileFile([string]$Path, [byte[]]$Before, [byte[]]$After) {
    $stage = "$Path.$([Path]::GetRandomFileName())"
    try {
        [File]::WriteAllBytes($stage, $After)
        if (![Linq.Enumerable]::SequenceEqual([File]::ReadAllBytes($Path), $Before)) {
            throw "File changed during profile update: $Path. Inspect with list before retrying."
        }
        [File]::Replace($stage, $Path, [NullString]::Value)
    } finally {
        [File]::Delete($stage)
    }
}

$profilesPath = Resolve-ProfileFile (Join-Path $PSScriptRoot 'profiles.json')
$configPath = Resolve-ProfileFile (Join-Path (Split-Path $PSScriptRoot -Parent) 'opencode.json')
$originalProfiles = [File]::ReadAllBytes($profilesPath)
$originalConfig = [File]::ReadAllBytes($configPath)
$manifest = Read-ProfileJson $originalProfiles
$config = Read-ProfileJson $originalConfig
$profiles = $manifest['profiles']
$active = $manifest['active'].Value
$agents = $config['agents']
if ($manifest['kind'].Value -cne 'ingcapadev.opencode-profiles' -or
    $manifest['version'].Type -ne 'Integer' -or $manifest['version'].Value -ne 1 -or
    $profiles -isnot [JObject] -or $active -isnot [string] -or $profiles[$active] -isnot [JObject]) {
    throw "Invalid profiles manifest or active profile: $profilesPath"
}
if ($agents -isnot [JObject]) { throw "Missing agents map: $configPath" }

$available = @($profiles.Properties().Name | Sort-Object)
$managed = @($profiles[$active].Properties().Name)
if (!$managed.Count) { throw "Empty profile '$active'." }
foreach ($profile in $available) {
    $route = $profiles[$profile]
    if ($profile -in @('list', 'sync') -or $profile -notmatch '^[a-z0-9][a-z0-9_-]*$' -or $route -isnot [JObject] -or
        @($route.Properties()).Count -ne $managed.Count) {
        throw "Invalid or incomplete profile '$profile'."
    }
    foreach ($agent in $managed) {
        $model = $route[$agent]
        if (!$agent.Trim() -or $model.Type -ne 'String' -or
            $model.Value -notmatch '\A[^/#\s]+/[^/#\s]+(?:/[^/#\s]+)*(?:#[^/#\s]+)?\z') {
            throw "Missing or invalid model for '$agent' in profile '$profile'."
        }
    }
}

$isList = $Name -in @('list', '-list', '--list', '-l', '')
if ($isList -or $Name -eq 'sync') { $Name = $active }
if ($Name -cnotin $available) {
    throw "Unknown profile '$Name'. Available: $($available -join ', ')"
}
$routing = $profiles[$Name]
$changes = foreach ($agent in $managed) {
    if ($agents[$agent] -isnot [JObject]) {
        throw "Profile '$Name' requires agent '$agent' in $configPath."
    }
    if (![JToken]::DeepEquals($agents[$agent]['model'], $routing[$agent])) { $agent }
}

if ($isList) {
    Write-Host "Active profile: $active"
    if ($changes) {
        Write-Host "Local models differ: $($changes -join ', '). Run sync to apply '$active'."
    } else {
        Write-Host 'Local models match the active profile.'
    }
    foreach ($profile in $available) {
        $marker = if ($profile -ceq $active) { '*' } else { ' ' }
        $route = $profiles[$profile]
        Write-Host ("{0} {1,-7} orchestrator={2} worker={3}" -f $marker, $profile,
            $route['ingcapa-dev-orchestrator'].Value, $route['capa-worker'].Value)
    }
    Write-Host "Usage: $PSCommandPath <list|sync|$($available -join '|')>"
    return
}

if (!$changes -and $Name -ceq $active) {
    Write-Host "Already synchronized: $Name"
    return
}
if ($changes) {
    foreach ($agent in $changes) {
        $agents[$agent]['model'] = $routing[$agent].DeepClone()
    }
    $updatedConfig = $utf8.GetBytes($config.ToString() + [Environment]::NewLine)
}

# Publish the non-secret manifest first so rollback never needs an on-disk config backup.
if ($Name -cne $active) {
    $manifest['active'] = [JValue]::new($Name)
    $updatedProfiles = $utf8.GetBytes($manifest.ToString() + [Environment]::NewLine)
    Publish-ProfileFile $profilesPath $originalProfiles $updatedProfiles
}
if (!$changes) {
    Write-Host "Active profile set to '$Name'; local models already match."
    return
}
try {
    Publish-ProfileFile $configPath $originalConfig $updatedConfig
} catch {
    if ($Name -cne $active) {
        try {
            Publish-ProfileFile $profilesPath $updatedProfiles $originalProfiles
        } catch {
            throw "Config update and manifest rollback failed. Check list before sync. $($_.Exception.Message)"
        }
    }
    throw
}
Write-Host "Applied OpenCode profile '$Name' to $configPath"
try {
    $opencode = Get-Command opencode -CommandType Application, ExternalScript -ErrorAction Stop |
        Select-Object -First 1
    & $opencode.Source reload | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Exit code: $LASTEXITCODE" }
    Write-Host 'OpenCode configuration reloaded.'
} catch {
    Write-Warning "Profile written; run 'opencode reload' if needed. $($_.Exception.Message)"
}
