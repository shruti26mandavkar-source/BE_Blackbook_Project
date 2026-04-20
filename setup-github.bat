@echo off
echo ============================================
echo GitHub Repository Setup Script
echo ============================================
echo.
echo Step 1: Authenticate with GitHub
echo Run: gh auth login --web
echo Then follow the prompts:
echo   - Select GitHub.com
echo   - Choose HTTPS
echo   - Press Enter to authenticate via web browser
echo   - Complete authentication in your browser
echo.
echo Step 2: After authentication, run this command:
echo   gh repo create field-wisdom --public --source=. --push
echo.
echo ============================================
pause
