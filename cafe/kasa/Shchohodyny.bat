@echo off
chcp 65001 >nul
rem Щогодини з 8:05 до 21:05 каса надсилає продажі в панель. Нічне надсилання о 00:00 лишається як було.
set "SELF=%~f0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "$s=[IO.File]::ReadAllText($env:SELF); Invoke-Expression $s.Substring($s.LastIndexOf('#PS#'))"
echo.
pause
exit /b
#PS#
$ErrorActionPreference = 'Stop'
try {
  $dir = Join-Path $env:LOCALAPPDATA 'KasaPanel'
  $ps = Join-Path $dir 'kasa-export.ps1'
  if (-not (Test-Path $ps) -or -not (Test-Path (Join-Path $dir 'kasa-config.xml'))) { throw 'Автоматичне надсилання на цьому комп''ютері не знайдено.' }
  if ([IO.File]::ReadAllText($ps) -notmatch 'ISOLATION LEVEL SNAPSHOT') { throw 'На касі стара версія програми.' }
  # через wscript, щоб щогодини на екрані каси не блимало чорне вікно
  $vbs = Join-Path $dir 'kasa-tykho.vbs'
  $run = 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File ""' + $ps + '"" -Auto -Days 45'
  [IO.File]::WriteAllText($vbs, 'WScript.Quit CreateObject("WScript.Shell").Run("' + $run + '", 0, True)', [Text.Encoding]::Unicode)
  $act = New-ScheduledTaskAction -Execute 'wscript.exe' -Argument "//B //Nologo `"$vbs`"" -WorkingDirectory $dir
  $when = 8..21 | ForEach-Object { New-ScheduledTaskTrigger -Daily -At ('{0:00}:05' -f $_) }
  $set = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 20)
  Register-ScheduledTask -TaskName 'KasaPanelHodyna' -Action $act -Trigger $when -Settings $set -Force | Out-Null
  Write-Host 'Розклад увімкнено. Перевіряю перше надсилання, зачекайте до 5 хвилин...'
  $log = Join-Path $dir 'kasa-log.txt'; $was = 0; if (Test-Path $log) { $was = [IO.File]::ReadAllText($log).Length }
  Start-ScheduledTask -TaskName 'KasaPanelHodyna'
  $new = ''; $t = 0
  while (-not $new -and $t -lt 300) { Start-Sleep -Seconds 3; $t += 3; if (Test-Path $log) { $new = [IO.File]::ReadAllText($log).Substring($was).Trim() } }
  Write-Host ''
  if ($new -match 'надіслано днів') { Write-Host 'ГОТОВО. Каса надсилатиме продажі щогодини з 8:05 до 21:05 і о 00:00.' -ForegroundColor Green }
  else { Write-Host "Розклад увімкнено, але перше надсилання не підтвердилося. Сфотографуйте це вікно. $new" -ForegroundColor Yellow }
} catch { Write-Host "НЕ ВДАЛОСЯ. Сфотографуйте це вікно. $_" -ForegroundColor Red }
