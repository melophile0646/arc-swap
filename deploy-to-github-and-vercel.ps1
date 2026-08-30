# ==============================================================================
# Arc Swap DApp: Automated GitHub & Vercel Deployment Script
# ==============================================================================

Write-Host "======================================================" -ForegroundColor Cyan
Write-Host "   ARC SWAP DAPP - GITHUB & VERCEL DEPLOY HELPER      " -ForegroundColor Yellow
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Initialize Git repository
if (-not (Test-Path ".git")) {
    Write-Host "[1/4] Initializing Git repository..." -ForegroundColor Green
    git init
    git branch -M main
} else {
    Write-Host "[1/4] Git repository already initialized." -ForegroundColor Green
}

# Step 2: Build project to ensure 100% clean bundle
Write-Host "[2/4] Testing production build..." -ForegroundColor Green
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed! Please fix errors before deploying." -ForegroundColor Red
    exit 1
}

# Step 3: Stage and Commit
Write-Host "[3/4] Staging and committing files..." -ForegroundColor Green
git add .
git commit -m "feat: complete Arc Swap DApp with on-chain wallet connect and liquidity"

Write-Host ""
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host " [4/4] READY TO PUSH & DEPLOY!" -ForegroundColor Green
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Create a new empty repository on GitHub named 'arc-swap-dapp' at:" -ForegroundColor White
Write-Host "   https://github.com/new" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. Run this command in PowerShell to push to GitHub:" -ForegroundColor White
Write-Host "   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/arc-swap-dapp.git" -ForegroundColor Yellow
Write-Host "   git push -u origin main" -ForegroundColor Yellow
Write-Host ""
Write-Host "3. Deploy to Vercel in 1 click:" -ForegroundColor White
Write-Host "   Option A: Go to https://vercel.com/new -> Import 'arc-swap-dapp' -> Click Deploy" -ForegroundColor Cyan
Write-Host "   Option B: Run in terminal -> npx vercel --prod" -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Cyan
