# Вивантаження продажів з бази "Підкова MagicPot" у CSV для панелі кав'ярні.
# Базу лише читає: кожен запит іде в транзакції READ ONLY. Нічого нікуди не надсилає.
param([int]$Days = 0, [switch]$Auto, [switch]$Reset)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$cfgFile = Join-Path $here 'kasa-config.xml'
$cp = [Text.Encoding]::GetEncoding(1251)

function Fail($text) { Write-Host ''; Write-Host $text -ForegroundColor Red; exit 1 }

function Choose($title, $list) {
  $list = @($list | Select-Object -Unique)
  if ($list.Count -le 1 -or $Auto) { return $list[0] }
  Write-Host $title
  for ($i = 0; $i -lt $list.Count; $i++) { Write-Host ("  {0}. {1}" -f ($i + 1), $list[$i]) }
  do { $n = (Read-Host 'Номер') -as [int] } while (-not $n -or $n -lt 1 -or $n -gt $list.Count)
  return $list[$n - 1]
}

function Find-Setup {
  Write-Host 'Шукаю програму та базу, це може тривати кілька хвилин...'
  $isql = @(); $db = @()
  foreach ($d in [IO.DriveInfo]::GetDrives() | Where-Object { $_.DriveType -eq 'Fixed' -and $_.IsReady }) {
    foreach ($top in Get-ChildItem $d.RootDirectory.FullName -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -notin 'Windows', 'Users', '$Recycle.Bin', 'ProgramData', 'System Volume Information' }) {
      foreach ($f in Get-ChildItem $top.FullName -Recurse -File -Include 'isql.exe', 'dataalias.ini' -ErrorAction SilentlyContinue) {
        if ($f.Name -eq 'isql.exe') { $isql += $f.FullName; continue }
        $ini = [IO.File]::ReadAllLines($f.FullName, $cp)
        foreach ($l in $ini) {
          if ($l -match '^DataBase(\d+)=(.+)$') {
            $n = $Matches[1]; $path = $Matches[2].Trim(); $srv = 'localhost'
            foreach ($s in $ini) { if ($s -match "^Server$n=(.+)$") { $srv = $Matches[1].Trim() } }
            if ($path -match 'magic' -and $path -notmatch 'C:\\Developer') { $db += "${srv}:$path" }
          }
        }
      }
    }
  }
  if (-not $isql) { Fail 'Не знайдено isql.exe (частина Firebird). Запустіть файл на головному комп''ютері каси, де лежить база.' }
  if (-not $db) {
    $p = Read-Host 'Базу не знайдено. Вставте повний шлях до файлу MagicPotData.FDB'
    if (-not $p) { Fail 'Шлях не вказано.' }
    $db = @("localhost:$p")
  }
  return @{ Isql = (Choose 'Знайдено кілька копій Firebird:' $isql); Db = (Choose 'Знайдено кілька баз. Оберіть робочу:' $db) }
}

function Invoke-Sql($cfg, $sql) {
  $in = [IO.Path]::GetTempFileName(); $out = [IO.Path]::GetTempFileName(); Remove-Item $out
  try {
    $text = "SET TRANSACTION READ ONLY ISOLATION LEVEL READ COMMITTED;`r`nSET HEADING OFF;`r`n$sql`r`nCOMMIT;`r`n"
    [IO.File]::WriteAllText($in, $text, $cp)
    $env:ISC_USER = 'SYSDBA'
    $env:ISC_PASSWORD = (New-Object Net.NetworkCredential('', $cfg.Password)).Password
    $old = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
    $err = & $cfg.Isql -q -b -m -ch WIN1251 -i $in -o $out $cfg.Db 2>&1 | Out-String
    $code = $LASTEXITCODE; $ErrorActionPreference = $old
    $lines = @(); if (Test-Path $out) { $lines = [IO.File]::ReadAllLines($out, $cp) }
    $bad = @($lines | Where-Object { $_ -match 'SQLSTATE|SQL error|Statement failed' })
    if ($code -ne 0 -or $bad) { throw ("Firebird: " + $err + ($lines[0..5] -join "`n")) }
    return , @($lines | Where-Object { $_.StartsWith('~') } | ForEach-Object { $_.Substring(1).TrimEnd() })
  } finally {
    Remove-Item Env:ISC_PASSWORD, Env:ISC_USER -ErrorAction SilentlyContinue
    Remove-Item $in, $out -ErrorAction SilentlyContinue
  }
}

# --- налаштування (пароль шифрується Windows для цього користувача) ---
if ($Reset -and (Test-Path $cfgFile)) { Remove-Item $cfgFile }
if (Test-Path $cfgFile) { $cfg = Import-Clixml $cfgFile; $first = $false }
else {
  if ($Auto) { Fail 'Спершу запустіть вивантаження вручну один раз.' }
  $cfg = Find-Setup; $first = $true
  Write-Host "База: $($cfg.Db)"
  $pw = Read-Host 'Пароль бази SYSDBA (якщо не змінювали, просто натисніть Enter)' -AsSecureString
  if ($pw.Length -eq 0) { $pw = ConvertTo-SecureString 'masterkey' -AsPlainText -Force }
  $cfg.Password = $pw
}
if (-not $Days) { if ($Auto) { $Days = 3 } elseif ($first) { $Days = 120 } else { $Days = 31 } }

$clean = { param($f, $n) "replace(replace(replace(cast(coalesce($f,'') as varchar($n)),';',','),ascii_char(13),' '),ascii_char(10),' ')" }
$item = & $clean 'a.name' 50
$cat = & $clean 'g.text' 30
$guest = & $clean "coalesce(nullif(trim(d.text),''),nullif(trim(i.deliveryname),''))" 100
$qty = 'iif(a.idtype=0 or coalesce(a.quantityfactor,0)=0,a.quantity,a.quantity/a.quantityfactor)'

# Та сама формула, що й у звіті "Продажі в розрізі страв": закриті, не скасовані чеки
$sales = @"
select '~'||coalesce(a.id_xf_menu_list,0)||';'||i.iddate||';'||coalesce(extract(hour from i.lastcreate)||':'||lpad(extract(minute from i.lastcreate),2,'0'),'')||';'||i.idkey||';'||$item||';'||$cat||';'||
 cast($qty as numeric(15,3))||';'||
 cast($qty*a.saleprice*(1-coalesce(a.discountex,0)/100.000) as numeric(15,2))||';'||
 cast($qty*a.saleprice*coalesce(a.discountex,0)/100.000 as numeric(15,2))||';'||
 $guest||';'||right(trim(coalesce(nullif(trim(d.phone),''),i.deliveryphone,'')),4)
from xf_invoice i
 join xf_inside a on a.id_xf_invoice=i.idkey
 left join xf_menu_list m on m.idkey=a.id_xf_menu_list
 left join xf_menu_groups g on g.idkey=m.id_xf_menu_groups
 left join discountcard d on d.idkey=i.iddiscountcard
where i.iddate>=current_date-$Days and i.idsave=1 and i.idcancel=0 and a.idcancel=0
order by i.iddate,i.idkey,a.idkey;
"@
# Собівартість порції за техкартою і закупівельними цінами; якщо ціни хоч одного продукту немає, поле порожнє
$costs = @"
select '~'||id_xf_menu_list||';'||cast(sum(cast(costprice as double precision)*quantity) as numeric(15,4))
from sp_calc_cards(current_date-180,current_date,0,'1,')
group by id_xf_menu_list having min(costprice)>0;
"@

try { $rows = Invoke-Sql $cfg $sales }
catch {
  if ("$_" -match 'password|user name') { Fail 'Пароль бази не підійшов. Запитайте його в підтримці Підкови: +38 (0312) 612136.' }
  Fail "Не вдалося прочитати базу.`n$_"
}
if ($first) { $cfg | Export-Clixml $cfgFile }
if (-not $rows.Count) { Fail "За останні $Days днів закритих чеків не знайдено. Можливо, обрано не ту базу: запустіть з параметром -Reset." }

$unit = @{}; $inv = [Globalization.CultureInfo]::InvariantCulture
try { foreach ($l in (Invoke-Sql $cfg $costs)) { $p = $l.Split(';'); $unit[$p[0]] = [double]::Parse($p[1], $inv) } }
catch { Write-Host 'Собівартість з техкарт прочитати не вдалося, вивантажую без неї.' -ForegroundColor Yellow }

$csv = New-Object Collections.Generic.List[string]
$csv.Add('Дата;Час;Номер чека;Товар;Категорія;Кількість;Сума після знижки;Знижка;Собівартість;Гість;Телефон')
$total = 0.0; $byDay = [ordered]@{}
foreach ($l in $rows) {
  $p = $l.Split(';'); if ($p.Count -ne 11) { Fail "Неочікуваний рядок бази: $l" }
  $k = ''; if ($unit.ContainsKey($p[0])) { $k = ($unit[$p[0]] * [double]::Parse($p[6], $inv)).ToString('0.00', $inv) }
  $a = [double]::Parse($p[7], $inv); $total += $a; $byDay[$p[1]] = [double]$byDay[$p[1]] + $a
  $csv.Add(($p[1..8] + $k + $p[9..10]) -join ';')
}
$file = Join-Path $here ("prodazhi_{0:yyyy-MM-dd}.csv" -f (Get-Date))
[IO.File]::WriteAllLines($file, $csv, (New-Object Text.UTF8Encoding($true)))

Write-Host ''
Write-Host ("Готово: {0} рядків, виручка {1:N2} грн" -f $rows.Count, $total) -ForegroundColor Green
Write-Host 'Останні дні (звірте зі Z-звітом):'
foreach ($d in @($byDay.Keys | Select-Object -Last 5)) { Write-Host ("  {0}   {1:N2}" -f $d, $byDay[$d]) }
Write-Host "Файл: $file"
if (-not $Auto) { try { Start-Process explorer.exe "/select,`"$file`"" } catch {} }
