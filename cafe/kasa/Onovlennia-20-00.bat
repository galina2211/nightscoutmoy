@echo off
chcp 65001 >nul
rem Додає до щоденного надсилання о 00:00 ще одне о 20:10. Базу каси не відкриває.
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; try { $t=@(Get-ScheduledTask | Where-Object { $_.Actions.Arguments -like '*KasaPanel*' }); if ($t.Count -ne 1) { exit 2 }; $g=@((New-ScheduledTaskTrigger -Daily -At '20:10'),(New-ScheduledTaskTrigger -Daily -At '00:00')); $t[0] | Set-ScheduledTask -Trigger $g | Out-Null; $n=@((Get-ScheduledTask | Where-Object { $_.Actions.Arguments -like '*KasaPanel*' }).Triggers).Count; if ($n -ne 2) { exit 3 } } catch { Write-Host $_; exit 1 }"
set K=%ERRORLEVEL%
echo.
if "%K%"=="0" echo ГОТОВО. Каса надсилатиме продажі щодня о 20:10 і о 00:00.
if "%K%"=="2" echo НЕ ВДАЛОСЯ: автоматичне надсилання на цьому комп'ютері не знайдено.
if "%K%"=="1" echo НЕ ВДАЛОСЯ. Сфотографуйте це вікно.
if "%K%"=="3" echo НЕ ВДАЛОСЯ. Сфотографуйте це вікно.
echo.
pause
