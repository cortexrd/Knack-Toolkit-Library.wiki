@echo off
cd /d "%~dp0"
echo Running Keyword URL Sync...
echo.
node sync_keywords.js
echo.
pause
