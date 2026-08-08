@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"

echo ============================================
echo   TruthLens - Starting Development Environment
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not on PATH.
    echo         Install it from https://nodejs.org and run this script again.
    pause
    exit /b 1
)

if not exist "server\.env" (
    echo [WARN] server\.env not found. Creating it from server\.env.example ...
    copy /y "server\.env.example" "server\.env" >nul
    echo [WARN] Open server\.env and set your real GEMINI_API_KEY before analyzing claims.
    echo.
)

if not exist "server\node_modules" (
    echo [INFO] Installing server dependencies...
    pushd server
    call npm install
    if errorlevel 1 (
        echo [ERROR] server dependency install failed.
        popd
        pause
        exit /b 1
    )
    popd
    echo.
)

if not exist "client\node_modules" (
    echo [INFO] Installing client dependencies...
    pushd client
    call npm install
    if errorlevel 1 (
        echo [ERROR] client dependency install failed.
        popd
        pause
        exit /b 1
    )
    popd
    echo.
)

echo [INFO] Launching backend  -^> http://localhost:5000
start "TruthLens Server" cmd /k "cd /d "%~dp0server" && npm start"

timeout /t 3 /nobreak >nul

echo [INFO] Launching frontend -^> http://localhost:5173
start "TruthLens Client" cmd /k "cd /d "%~dp0client" && npm run dev"

timeout /t 4 /nobreak >nul
start "" "http://localhost:5173"

echo.
echo TruthLens is running in two separate windows (Server + Client).
echo Close those windows (or Ctrl+C inside them) to stop the app.
echo.
pause
