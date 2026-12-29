@echo off
chcp 65001 >nul
rem Вимикає лише щогодинне надсилання. Нічне о 00:00 лишається.
schtasks.exe /Delete /F /TN KasaPanelHodyna
if errorlevel 1 (echo НЕ ВДАЛОСЯ. Сфотографуйте це вікно.) else (echo ГОТОВО. Щогодинне надсилання вимкнено, нічне о 00:00 працює.)
echo.
pause
