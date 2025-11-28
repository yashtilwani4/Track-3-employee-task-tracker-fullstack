@echo off
echo ========================================
echo Employee Task Tracker - Quick Start
echo ========================================
echo.

echo Checking Docker...
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Docker is not installed or not running!
    echo Please install Docker Desktop from https://www.docker.com/
    pause
    exit /b 1
)

echo Docker found!
echo.

echo Starting services with Docker Compose...
docker-compose up -d

echo.
echo Waiting for services to start...
timeout /t 10 /nobreak >nul

echo.
echo Running database migrations...
docker-compose exec -T backend npm run migrate

echo.
echo Seeding database with sample data...
docker-compose exec -T backend npm run seed

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:3000
echo.
echo Login credentials:
echo   Email:    admin@company.com
echo   Password: admin123
echo.
echo To view logs: docker-compose logs -f
echo To stop:      docker-compose down
echo.
pause
