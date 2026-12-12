@echo off
title LocalShare Wi-Fi Transfer
cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Download Node.js from https://nodejs.org
    pause
    exit /b 1
)

if not "%~1"=="" (
    node server.js --dir "%~1"
) else (
    node server.js
)
pause
