$ErrorActionPreference = "Stop"

$refDir = Join-Path (Split-Path $PSScriptRoot -Parent) "references"
New-Item -ItemType Directory -Force -Path $refDir | Out-Null

$header = @"
<!--
REFERENCE ONLY — DO NOT EXECUTE OR COPY REPO-SPECIFIC COMMANDS.
Use this file strictly as a structural example for: multi-package monorepo, iteration vs. pre-PR commands, dependency graph in 1 sentence, and Good/Bad code pairs.
-->

"@

$content = Invoke-RestMethod -Uri "https://raw.githubusercontent.com/anomalyco/opencode/dev/AGENTS.md"
Set-Content -Path (Join-Path $refDir "ref-opencode-monorepo.md") -Value ($header + $content) -Encoding UTF8
Write-Host "Synced ref-opencode-monorepo.md to $refDir"
