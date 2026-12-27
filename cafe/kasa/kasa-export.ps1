# Вивантаження продажів з бази "Підкова MagicPot" у CSV для панелі кав'ярні.
# Базу лише читає: кожен запит іде в транзакції READ ONLY. Нічого нікуди не надсилає.
param([int]$Days = 0, [switch]$Auto, [switch]$Reset, [string[]]$Root, [string]$Known = 'C:\PidkovaXE\Database\pxe_data.fdb')
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$cfgFile = Join-Path $here 'kasa-config.xml'
$cp = [Text.Encoding]::GetEncoding(1251)

function Fail($text) { Write-Host ''; Write-Host $text -ForegroundColor Red; exit 1 }

# isql того Firebird, що зараз працює на цьому комп'ютері: його версія точно підходить до бази
function Get-ServerIsql {
  $res = @()
  try {
    foreach ($s in Get-WmiObject Win32_Service | Where-Object { $_.PathName -match 'fbserver|firebird|fb_inet|fbguard' }) {
      $exe = ($s.PathName -replace '^"([^"]+)".*$', '$1') -replace '(?i)(\.exe)\s.*$', '$1'
      $dir = Split-Path -Parent $exe
      foreach ($p in (Join-Path $dir 'isql.exe'), (Join-Path (Split-Path -Parent $dir) 'isql.exe'), (Join-Path $dir 'bin\isql.exe')) { if (Test-Path $p) { $res += $p } }
    }
  } catch {}
  return $res
}

function Find-Setup {
  if (-not $Root -and (Test-Path $Known)) {
    Write-Host "Знайдено базу: $Known"
    $isql = @(Get-ServerIsql)
    $app = Split-Path -Parent (Split-Path -Parent $Known)
    $dirs = @($app) + @('C:\Program Files', 'C:\Program Files (x86)' | Where-Object { Test-Path $_ } | ForEach-Object { Get-ChildItem $_ -Directory -Filter '*irebird*' -ErrorAction SilentlyContinue } | ForEach-Object { $_.FullName })
    foreach ($d in $dirs) { $isql += @(Get-ChildItem $d -Recurse -File -Include 'isql.exe' -ErrorAction SilentlyContinue | ForEach-Object { $_.FullName }) }
    if ($isql.Count) { return @{ Isql = @($isql | Select-Object -Unique); Db = "localhost:$Known" } }
  }
  Write-Host 'Шукаю програму та базу на всіх дисках. Зачекайте, це може тривати 5-10 хвилин...'
  $isql = @(Get-ServerIsql); $found = @{}; $notes = @()
  $roots = $Root
  if (-not $roots) { $roots = [IO.DriveInfo]::GetDrives() | Where-Object { $_.DriveType -eq 'Fixed' -and $_.IsReady } | ForEach-Object { $_.RootDirectory.FullName } }
  foreach ($r in $roots) {
    $places = @(Get-ChildItem $r -Force -ErrorAction SilentlyContinue | Where-Object { $_.Name -notin 'Windows', '$Recycle.Bin', 'System Volume Information' })
    foreach ($top in $places) {
      if ($top.PSIsContainer) {
        Write-Host "  $($top.FullName)"
        $files = Get-ChildItem $top.FullName -Recurse -File -Force -Include 'isql.exe', 'dataalias.ini', '*.fdb', '*.gdb' -ErrorAction SilentlyContinue
      } else { $files = @($top | Where-Object { $_.Extension -in '.fdb', '.gdb' }) }
      foreach ($f in $files) {
        if ($f.Name -eq 'isql.exe') { $isql += $f.FullName }
        elseif ($f.Name -eq 'dataalias.ini') {
          $ini = [IO.File]::ReadAllLines($f.FullName, $cp)
          $notes += $f.FullName; $notes += @($ini | Where-Object { $_ -match '^(Server|DataBase)\d+=' } | ForEach-Object { "    $_" })
          foreach ($l in $ini) {
            if ($l -match '^DataBase(\d+)=(.+)$') {
              $n = $Matches[1]; $path = $Matches[2].Trim(); $srv = 'localhost'
              foreach ($x in $ini) { if ($x -match "^Server$n=(.+)$") { $srv = $Matches[1].Trim() } }
              # локальні файли знайдемо самі; тут цікава лише база на іншому комп'ютері
              if ($srv -notin 'local', 'localhost', '127.0.0.1', '.', $env:COMPUTERNAME) { $found["${srv}:$path"] = @{ T = $f.LastWriteTime; S = "на комп'ютері $srv" } }
            }
          }
        }
        elseif ($f.Name -notmatch '^security\d*\.|^employee\.') {
          $found["localhost:$($f.FullName)"] = @{ T = $f.LastWriteTime; S = ('{0:N0} МБ, змінено {1:dd.MM.yyyy HH:mm}' -f ($f.Length / 1MB), $f.LastWriteTime) }
        }
      }
    }
  }
  if (-not $isql) { Fail 'Не знайдено isql.exe (частина Firebird). Запустіть файл на головному комп''ютері каси, де лежить база.' }
  $keys = @($found.Keys | Sort-Object { $found[$_].T } -Descending)
  if (-not $keys.Count) {
    Write-Host 'Базу не знайдено. Сфотографуйте це вікно:' -ForegroundColor Yellow
    $notes | ForEach-Object { Write-Host $_ }
    $p = Read-Host 'Якщо знаєте шлях до бази, вставте його; якщо ні, натисніть Enter'
    if (-not $p) { Fail 'Роботу зупинено, нічого не змінено.' }
    return @{ Isql = @($isql | Select-Object -Unique); Db = "localhost:$p" }
  }
  $n = 1
  if ($keys.Count -gt 1) {
    Write-Host ''; Write-Host 'Знайдено кілька баз. Робоча зазвичай перша: її змінено останньою.'
    for ($i = 0; $i -lt $keys.Count -and $i -lt 15; $i++) { Write-Host ("  {0}. {1}`n       {2}" -f ($i + 1), $keys[$i], $found[$keys[$i]].S) }
    do { $a = Read-Host 'Номер (Enter = 1)'; if ($a -eq '') { $a = 1 }; $n = $a -as [int] } while (-not $n -or $n -lt 1 -or $n -gt $keys.Count)
  }
  return @{ Isql = @($isql | Select-Object -Unique); Db = $keys[$n - 1] }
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
    $bad = @($lines | Where-Object { -not $_.StartsWith('~') -and $_ -match 'SQLSTATE|SQL error|Statement failed' })
    if ($code -ne 0 -or $bad) { throw ("Firebird: " + $err + (@($lines | Select-Object -First 6) -join "`n")) }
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

# Опис таблиць без жодних даних: назви, поля, кількість рядків
$struct = @"
select '~V;'||rdb`$get_context('SYSTEM','ENGINE_VERSION') from rdb`$database;
select '~F;'||trim(r.rdb`$relation_name)||';'||trim(r.rdb`$field_name)||';'||f.rdb`$field_type||';'||coalesce(f.rdb`$field_scale,0)||';'||coalesce(f.rdb`$character_length,0)||';'||coalesce(replace(replace(cast(substring(r.rdb`$description from 1 for 200) as varchar(200)),ascii_char(13),' '),ascii_char(10),' '),'')
from rdb`$relation_fields r join rdb`$fields f on f.rdb`$field_name=r.rdb`$field_source
where coalesce(r.rdb`$system_flag,0)=0 order by r.rdb`$relation_name,r.rdb`$field_position;
select '~K;'||trim(i.rdb`$relation_name)||';'||trim(g.rdb`$field_name)||';'||trim(p.rdb`$relation_name)
from rdb`$indices i join rdb`$index_segments g on g.rdb`$index_name=i.rdb`$index_name join rdb`$indices p on p.rdb`$index_name=i.rdb`$foreign_key;
set term ^ ;
execute block returns (s varchar(200)) as declare t varchar(100); declare n bigint;
begin
  for select trim(rdb`$relation_name) from rdb`$relations where coalesce(rdb`$system_flag,0)=0 and rdb`$view_blr is null into :t do
  begin
    n=-1;
    begin execute statement 'select count(*) from "'||t||'"' into :n; when any do n=-1; end
    s='~N;'||t||';'||n; suspend;
  end
end^
set term ; ^
"@

function Save-Structure($why) {
  $f = Join-Path $here 'struktura-bazy.txt'
  $t = @("$why", "isql: $($cfg.Isql)", "db: $($cfg.Db)")
  try { $t += Invoke-Sql $cfg $struct } catch { $t += "struct: $_" }
  [IO.File]::WriteAllLines($f, [string[]]$t, (New-Object Text.UTF8Encoding($true)))
  Write-Host ''
  Write-Host 'Базу відкрито, але таблиці в ній інші, ніж очікувалося.' -ForegroundColor Yellow
  Write-Host 'Надішліть Claude файл struktura-bazy.txt. У ньому лише назви таблиць, без продажів і гостей.' -ForegroundColor Yellow
  Write-Host "Файл: $f"
  if (-not $Auto) { try { Start-Process explorer.exe "/select,`"$f`"" } catch {} }
  exit 2
}

# підключення: пробуємо кожну знайдену копію isql
$errs = @(); $ok = $false
foreach ($x in @($cfg.Isql)) {
  $try = @{ Isql = $x; Db = $cfg.Db; Password = $cfg.Password }
  try { if ((Invoke-Sql $try "select '~1' from rdb`$database;").Count) { $cfg.Isql = $x; $ok = $true; break } } catch { $errs += "$x`n   $_" }
}
if (-not $ok) {
  if ("$errs" -match 'password|user name') { Fail "Пароль бази не підійшов. Запитайте його в підтримці Підкови: +38 (0312) 612136.`n$($errs -join "`n")" }
  Fail "Не вдалося підключитися до бази. Сфотографуйте це вікно.`n$($errs -join "`n")"
}
if ($first) { $cfg | Export-Clixml $cfgFile }
Write-Host 'Базу відкрито, читаю продажі...'
try { $rows = Invoke-Sql $cfg $sales } catch { Save-Structure "sales: $_" }
if (-not $rows.Count) { Save-Structure "0 rows for $Days days" }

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
