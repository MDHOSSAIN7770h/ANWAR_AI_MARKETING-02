@echo off
cd /d "%~dp0"
echo Starting ANWAR_AI_MARKETING on http://localhost:8085 ...
start "" http://localhost:8085
node server.js
pause
