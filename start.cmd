@echo off
rem Double-click to run PT Bridge on this computer. Close this window to stop it.
start "" http://localhost:8088/
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1" -Port 8088
pause
