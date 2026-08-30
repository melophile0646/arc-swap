@echo off
echo ======================================================
echo    ARC SWAP DAPP - GITHUB & VERCEL DEPLOYMENT
echo ======================================================
echo.
echo [1/3] Testing production build...
call npm run build
if %errorlevel% neq 0 (
    echo Build failed!
    pause
    exit /b %errorlevel%
)

echo.
echo [2/3] Preparing git commit...
if not exist ".git" (
    git init
    git branch -M main
)
git add .
git commit -m "feat: complete Arc Swap DApp with on-chain wallet connect and liquidity"

echo.
echo [3/3] Ready to deploy!
echo.
echo Next steps:
echo 1. Create a repository on https://github.com/new
echo 2. Run: git remote add origin https://github.com/YOUR_USER/arc-swap-dapp.git
echo 3. Run: git push -u origin main
echo 4. Import the repo to https://vercel.com/new or run 'npx vercel --prod'
echo ======================================================
pause
