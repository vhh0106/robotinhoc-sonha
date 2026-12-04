@echo off
title RoboTinHoc & Cong Nghe 3D Realtime (Firebase)
cd /d "%~dp0"
echo Dang khoi dong RoboTinHoc 3D Realtime tai http://localhost:3002 ...
start "" "http://localhost:3002"
node server.js
pause
