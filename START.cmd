@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install Node.js 22.12 or newer from https://nodejs.org/
  echo Then reopen this file.
  pause
  exit /b 1
)
node scripts\check-node.mjs
if errorlevel 1 (
  pause
  exit /b 1
)
if not exist node_modules\vite\bin\vite.js (
  echo Installing React and Vite. Internet is required for this first run.
  call npm.cmd ci
  if errorlevel 1 (
    echo Installation failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)
echo.
echo FORGE KG - React + Vite
 echo Keep this window open while using the website.
echo The browser will open at the available Local URL printed below.
echo.
call npm.cmd run dev -- --open
if errorlevel 1 (
  echo.
  echo Launch failed. Read the error above.
  pause
  exit /b 1
)
endlocal
