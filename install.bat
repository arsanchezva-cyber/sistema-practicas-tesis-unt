@echo off
title Instalador Sistema UNT
color 0A

echo ========================================
echo   INSTALANDO SISTEMA UNT
echo   Base de datos: practicasprepo
echo ========================================
echo.

echo [1/4] Creando archivo .env del backend...
cd backend
echo DATABASE_URL="postgresql://postgres:123456@localhost:5432/practicasprepo?schema=public" > .env
echo JWT_SECRET="mi-super-secreto-jwt-2025" >> .env
echo JWT_EXPIRES_IN="24h" >> .env
echo PORT=4000 >> .env
echo NODE_ENV="development" >> .env
echo FRONTEND_URL="http://localhost:3000" >> .env
cd ..

echo [2/4] Instalando backend...
cd backend
call npm install
cd ..

echo [3/4] Configurando frontend...
cd frontend
echo NEXT_PUBLIC_API_URL="http://localhost:4000" > .env.local
call npm install
cd ..

echo [4/4] Creando archivos de configuracion completados
echo.

echo ========================================
echo   INSTALACION COMPLETADA!
echo ========================================
echo.
echo La base de datos debe crearse MANUALMENTE:
echo   1. Abrir pgAdmin o terminal
echo   2. Crear base de datos: practicasprepo
echo   3. Ejecutar: database/init.sql
echo   4. Ejecutar: database/seeds/seed.sql
echo.
echo Para iniciar el sistema:
echo   Terminal 1: cd backend ^&^& npm run start:dev
echo   Terminal 2: cd frontend ^&^& npm run dev
echo.
echo Accede a: http://localhost:3000
echo Usuario: admin@unt.edu.pe
echo Contraseña: password123
pause

