@echo off
title Auto Deploy Vercel

cd /d "C:\Users\ANDERSON\Downloads\Projetos Sites\Pizzaria Bom Sabor"

echo ==========================================
echo Verificando alteracoes...
echo ==========================================

git add .

git diff --cached --quiet
if %errorlevel%==0 (
echo Nenhuma alteracao encontrada.
pause
exit
)

set commitmsg=Atualizacao automatica %date% %time%

git commit -m "%commitmsg%"

if %errorlevel% neq 0 (
echo Erro ao criar commit.
pause
exit
)

git push origin main

if %errorlevel% neq 0 (
echo Erro no push para GitHub.
pause
exit
)

echo ==========================================
echo Deploy enviado com sucesso!
echo GitHub sincronizado
echo A Vercel ira atualizar automaticamente.
echo ==========================================

pause
