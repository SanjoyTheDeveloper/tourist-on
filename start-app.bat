@echo off
title Let's Wander - Launcher
echo ============================================
echo   Starting Let's Wander (Backend + Frontend)
echo ============================================

if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    call npm install --prefix frontend
)

echo Starting Java Spring Boot Backend on port 8080...
if exist "backend\target\letswander-backend-1.0.0.jar" (
    start "LetsWander Backend (8080)" cmd /k "java -jar backend\target\letswander-backend-1.0.0.jar"
) else (
    start "LetsWander Backend (8080)" cmd /k "mvn spring-boot:run -f backend\pom.xml"
)

timeout /t 4 /nobreak >nul

echo Starting Next.js Frontend on port 3000...
start "LetsWander Frontend (3000)" cmd /k "npm run dev"

echo.
echo Both servers are starting!
echo Website: http://localhost:3000
echo Admin:   http://localhost:3000/admin
pause
