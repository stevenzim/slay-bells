@echo off
rem Double-click me. Starts the party on this computer and opens the game with the QR code for the phones.
title Slay Bells - the party
cd /d "%~dp0"
if not exist "game\node\node.exe" goto unpack
"game\node\node.exe" "game\party\server.mjs" %*
if errorlevel 1 pause
exit /b
:unpack
echo.
echo   Please unpack the zip first: right-click it, choose "Extract All",
echo   then start the party from the new folder.
echo.
pause
