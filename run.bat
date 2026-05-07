@echo off
cd /d "%~dp0"

echo ==============================================
echo Capybara Desktop Widget Launcher
echo ==============================================

set PYTHON_PATH="C:\Users\bjdls\miniconda3\pythonw.exe"

if exist %PYTHON_PATH% (
    echo [INFO] Starting Capybara Widget in Background...
    start "" %PYTHON_PATH% app.py
    exit
) else (
    echo [ERROR] Python not found at: %PYTHON_PATH%
    echo Please check your python installation.
    pause
    exit
)
