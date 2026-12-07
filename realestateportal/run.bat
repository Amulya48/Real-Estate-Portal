@echo off
setlocal
title Real Estate Portal Launcher
color 0A

set "BACKEND_DIR=C:\Realestateportal\realestateportal"
set "FRONTEND_DIR="

echo ==========================================
echo          REAL ESTATE PORTAL
echo ==========================================
echo.
echo Enter the React frontend folder path.
echo It must be the folder containing package.json.
echo Example: C:\Realestateportal\frontend
echo.
set /p "FRONTEND_DIR=Frontend folder path: "

if not exist "%BACKEND_DIR%\mvnw.cmd" (
    echo ERROR: Backend folder not found: %BACKEND_DIR%
    pause
    exit /b 1
)

if not exist "%FRONTEND_DIR%\package.json" (
    echo ERROR: package.json was not found in: %FRONTEND_DIR%
    pause
    exit /b 1
)

echo.
echo Checking backend port 8081...
powershell -NoProfile -Command "if (Test-NetConnection localhost -Port 8081 -InformationLevel Quiet) { exit 0 } else { exit 1 }"
if errorlevel 1 (
    echo Starting Spring Boot backend...
    start "Real Estate Backend" /D "%BACKEND_DIR%" cmd /k "mvnw.cmd spring-boot:run"
) else (
    echo Backend is already running on port 8081.
)

echo.
echo Checking frontend port 3000...
powershell -NoProfile -Command "if (Test-NetConnection localhost -Port 3000 -InformationLevel Quiet) { exit 0 } else { exit 1 }"
if errorlevel 1 (
    echo Starting React frontend without its automatic browser launch...
    start "Real Estate Frontend" /D "%FRONTEND_DIR%" cmd /k "set BROWSER=none&& npm start"
) else (
    echo Frontend is already running on port 3000.
)

echo.
echo Waiting for the React website...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$url='http://localhost:3000'; $deadline=(Get-Date).AddMinutes(3); do { try { $r=Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 3; if ($r.StatusCode -ge 200 -and $r.StatusCode -lt 500) { Start-Process $url; exit 0 } } catch {}; Start-Sleep -Seconds 3 } while ((Get-Date) -lt $deadline); Write-Host 'React did not respond. Check the frontend terminal for errors.'; exit 1"

if errorlevel 1 (
    echo.
    echo Website did not respond. Check the frontend terminal.
    pause
    exit /b 1
)

echo.
echo Real Estate Portal opened once at http://localhost:3000
echo Keep both application terminals open.
pause
endlocal
