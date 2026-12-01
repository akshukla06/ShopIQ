# Ralph Wiggum Autonomous Loop Script for Antigravity

param (
    [string]$TaskFile = ".planning/ROADMAP.md",
    [string]$LogFile = ".planning/progress.txt",
    [int]$MaxIterations = 10
)

function Write-ProgressLog ($Message) {
    try {
        $Timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        "[$Timestamp] $Message" | Out-File -FilePath $LogFile -Append -Encoding utf8
    } catch {
        # Fallback if file lock happens
        Start-Sleep -Milliseconds 100
        $Timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        "[$Timestamp] $Message" | Out-File -FilePath $LogFile -Append -Encoding utf8
    }
}

Write-Host "=== Starting Ralph Loop for Antigravity (Max $MaxIterations iterations) ===" -ForegroundColor Cyan

for ($i = 1; $i -le $MaxIterations; $i++) {
    Write-Host "`n--- Iteration $i of $MaxIterations ---" -ForegroundColor Yellow
    
    # Check if task file exists
    if (-not (Test-Path $TaskFile)) {
        Write-Host "[!] Task file $TaskFile not found. Exiting loop." -ForegroundColor Red
        break
    }
    
    # Log progress iteration
    Write-ProgressLog "Started Iteration $i"
    
    Write-Host "[*] Executing build verification for step $i..." -ForegroundColor Green
    
    # Progress verification
    npm run build
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[+] Verification passed for iteration $i" -ForegroundColor Green
        Write-ProgressLog "Iteration $i passed build verification."
    } else {
        Write-Host "[!] Build verification failed on iteration $i" -ForegroundColor Red
        Write-ProgressLog "Iteration $i failed verification."
        break
    }
}

Write-Host "`n=== Ralph Loop Finished ===" -ForegroundColor Cyan
