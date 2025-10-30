# sync-cursor-files.ps1
# Copies all cursor rules and commands from cursor-dev-starter to target project
# Usage: .\sync-cursor-files.ps1 <target-project-path>

param(
    [Parameter(Mandatory=$true)]
    [string]$TargetProject
)

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$SourceDir = $ScriptDir

# Validate target project exists
if (-not (Test-Path $TargetProject)) {
    Write-Error "Target project path does not exist: $TargetProject"
    exit 1
}

Write-Host "Syncing cursor files from $SourceDir to $TargetProject" -ForegroundColor Cyan

# Create directories if they don't exist
$RulesDir = Join-Path $TargetProject ".cursor\rules"
$CommandsDir = Join-Path $TargetProject ".cursor\commands"
$CommandsExecDir = Join-Path $TargetProject "commands"

New-Item -ItemType Directory -Path $RulesDir -Force | Out-Null
New-Item -ItemType Directory -Path $CommandsDir -Force | Out-Null
New-Item -ItemType Directory -Path $CommandsExecDir -Force | Out-Null

# Find all .mdc files (potential rules)
$mdcFiles = Get-ChildItem -Path $SourceDir -Recurse -Filter "*.mdc" -File | Where-Object { 
    $_.FullName -notlike "*cursor-dev-starter-temp*"
}

# Copy rules (.mdc files with alwaysApply: true)
$rulesCopied = 0
foreach ($file in $mdcFiles) {
    $content = Get-Content $file.FullName -Raw
    if ($content -match "alwaysApply:\s*true") {
        $dest = Join-Path $RulesDir $file.Name
        Copy-Item $file.FullName -Destination $dest -Force
        Write-Host "  ✓ Rule: $($file.Name) → .cursor\rules\" -ForegroundColor Green
        $rulesCopied++
    }
}

# Find command documentation files (.md or .mdc starting with "## Command:")
$commandDocs = Get-ChildItem -Path $SourceDir -Recurse -Include *.md,*.mdc -File | Where-Object { 
    $_.FullName -notlike "*cursor-dev-starter-temp*"
} | Where-Object {
    $content = Get-Content $_.FullName -TotalCount 5 -Raw
    $content -match "^## Command:"
}

# Copy command documentation
$docsCopied = 0
foreach ($file in $commandDocs) {
    $dest = Join-Path $CommandsDir $file.Name
    Copy-Item $file.FullName -Destination $dest -Force
    Write-Host "  ✓ Command doc: $($file.Name) → .cursor\commands\" -ForegroundColor Green
    $docsCopied++
}

# Find command executables (.mjs files in test-drive-development that look like commands)
$mjsFiles = Get-ChildItem -Path $SourceDir -Recurse -Filter "*.mjs" -File | Where-Object { 
    $_.FullName -notlike "*cursor-dev-starter-temp*" -and
    ($_.Directory.Name -eq "test-drive-development" -or $_.Directory.Name -eq "commands")
}

# Copy command executables
$execsCopied = 0
foreach ($file in $mjsFiles) {
    $dest = Join-Path $CommandsExecDir $file.Name
    Copy-Item $file.FullName -Destination $dest -Force
    Write-Host "  ✓ Command exec: $($file.Name) → commands\" -ForegroundColor Green
    $execsCopied++
}

# Summary
Write-Host "`nSync complete!" -ForegroundColor Cyan
Write-Host "  Rules copied: $rulesCopied" -ForegroundColor White
Write-Host "  Command docs copied: $docsCopied" -ForegroundColor White
Write-Host "  Command executables copied: $execsCopied" -ForegroundColor White

