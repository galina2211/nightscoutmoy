# Вивантаження продажів з бази "Підкова MagicPot" у CSV для панелі кав'ярні.
# Базу лише читає: кожен запит іде в транзакції READ ONLY.
# Без параметрів лише зберігає файл поруч. З -Auto надсилає останні дні зашифрованими у форму з kasa-panel.json.
# З -Setup вмикає щоденне надсилання о 20:10 і 00:00.
param([int]$Days = 0, [switch]$Auto, [switch]$Setup, [switch]$Reset, [string[]]$Root, [string]$Known = 'C:\PidkovaXE\Database\pxe_data.fdb')
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$cfgFile = Join-Path $here 'kasa-config.xml'
$cp = [Text.Encoding]::GetEncoding(1251)

function Fail($text) { if ($Auto) { Write-Log $text }; Write-Host ''; Write-Host $text -ForegroundColor Red; exit 1 }

# isql того Firebird, що зараз працює на цьому комп'ютері: його версія точно підходить до бази
# --- передача в панель: gzip, AES-256-CBC, HMAC-SHA256; ключ лише на касі та в панелі ---
function Protect-Text($text, $key) {
  $k = [Convert]::FromBase64String($key); $enc = New-Object byte[] 32; $mac = New-Object byte[] 32
  [Array]::Copy($k, 0, $enc, 0, 32); [Array]::Copy($k, 32, $mac, 0, 32)
  $raw = [Text.Encoding]::UTF8.GetBytes($text); $ms = New-Object IO.MemoryStream
  $gz = New-Object IO.Compression.GZipStream($ms, [IO.Compression.CompressionMode]::Compress); $gz.Write($raw, 0, $raw.Length); $gz.Close(); $zip = $ms.ToArray()
  $aes = [Security.Cryptography.Aes]::Create(); $aes.Mode = 'CBC'; $aes.Padding = 'PKCS7'; $aes.Key = $enc; $aes.GenerateIV()
  $ct = $aes.CreateEncryptor().TransformFinalBlock($zip, 0, $zip.Length)
  [byte[]]$body = $aes.IV + $ct
  $h = New-Object Security.Cryptography.HMACSHA256 -ArgumentList (, $mac)
  return 'K1.' + [Convert]::ToBase64String($body) + '.' + [Convert]::ToBase64String($h.ComputeHash($body))
}

function Send-Panel($csv, $full) {
  $pf = Join-Path $here 'kasa-panel.json'
  if (-not (Test-Path $pf)) { throw 'Немає файлу kasa-panel.json.' }
  $p = [IO.File]::ReadAllText($pf) | ConvertFrom-Json
  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
  $ProgressPreference = 'SilentlyContinue'
  $page = Invoke-WebRequest -Uri $p.form -UseBasicParsing -TimeoutSec 60
  $m = [regex]::Match($page.Content, 'FB_PUBLIC_LOAD_DATA_\s*=[\s\S]*?\[\[(\d+),(?:null|\[)')
  $a = [regex]::Match($page.Content, 'action="([^"]+/formResponse)"')
  if (-not $m.Success -or -not $a.Success) { throw 'Форма закрита або вимагає входу в Google.' }
  $mark = Join-Path $here 'kasa-sent.txt'; $from = (Get-Date).Date.AddDays(-3)
  if (Test-Path $mark) { $last = [datetime]::ParseExact([IO.File]::ReadAllText($mark).Trim(), 'yyyy-MM-dd', $null).AddDays(-2); if ($last -lt $from) { $from = $last } }
  if ($full -or $from -lt (Get-Date).Date.AddDays(-390)) { $from = (Get-Date).Date.AddDays(-390) }
  $from = $from.ToString('yyyy-MM-dd'); $groups = [ordered]@{}
  foreach ($l in ($csv | Select-Object -Skip 1)) { $d = $l.Substring(0, 10); if ($d -ge $from) { if (-not $groups.Contains($d)) { $groups[$d] = New-Object Collections.Generic.List[string] }; $groups[$d].Add($l) } }
  $now = (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
  # один пакет: кілька цілих днів, до 900 рядків (Google приймає щонайменше 28 тисяч символів)
  $packs = New-Object Collections.ArrayList; $cur = $null; $size = 0
  foreach ($d in @($groups.Keys)) { if ($null -eq $cur -or $size + $groups[$d].Count -gt 900) { $cur = New-Object Collections.ArrayList; [void]$packs.Add($cur); $size = 0 }; [void]$cur.Add($d); $size += $groups[$d].Count }
  $done = 0; $next = $null
  foreach ($pack in $packs) {
    # перший рядок: з якого дня пакет повний, щоб панель прибрала дні, яких у касі вже немає
    $d = $pack[0]; if ($next) { $d = $next }; $next = [datetime]::ParseExact($pack[$pack.Count - 1], 'yyyy-MM-dd', $null).AddDays(1).ToString('yyyy-MM-dd'); $body = New-Object Collections.Generic.List[string]; $body.Add($csv[0]); foreach ($x in $pack) { $body.AddRange($groups[$x]) }
    $token = Protect-Text ("$d`n$now`n" + ($body -join "`n")) $p.key
    if ($token.Length -gt 28000) { throw "День $d завеликий для відправлення." }
    $res = Invoke-WebRequest -Uri ($a.Groups[1].Value -replace '&amp;', '&') -Method Post -Body @{ ('entry.' + $m.Groups[1].Value) = $token } -UseBasicParsing -TimeoutSec 60
    if ($res.StatusCode -ne 200 -or $res.Content -match 'action="[^"]+/formResponse"') { throw "Форма не прийняла день $d." }
    $done += $pack.Count; if ($full) { Write-Host "  надіслано днів: $done з $($groups.Count)" }
  }
  [IO.File]::WriteAllText($mark, (Get-Date).ToString('yyyy-MM-dd'))
  return $groups.Count
}

function Write-Log($text) { [IO.File]::AppendAllText((Join-Path $here 'kasa-log.txt'), ("{0:yyyy-MM-dd HH:mm}  {1}`r`n" -f (Get-Date), $text)) }

# копія в окремій папці, щоб прибирання робочого стола нічого не зламало
function Install-Daily {
  $dir = Join-Path $env:LOCALAPPDATA 'KasaPanel'
  New-Item -ItemType Directory -Force $dir | Out-Null
  foreach ($f in 'kasa-export.ps1', 'kasa-config.xml', 'kasa-panel.json') { Copy-Item (Join-Path $here $f) $dir -Force }
  $run = "-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$dir\kasa-export.ps1`" -Auto"
  if (-not (Get-Command Register-ScheduledTask -ErrorAction SilentlyContinue)) {   # Windows 7
    $tr = 'powershell.exe ' + ($run -replace '"', '\"')
    foreach ($t in @('KasaPanel', '00:00'), @('KasaPanelVechir', '20:10')) {
      & schtasks.exe /Create /F /SC DAILY /ST $t[1] /TN $t[0] /TR $tr | Out-Null
      if ($LASTEXITCODE) { throw "schtasks: $LASTEXITCODE" }
    }
    return
  }
  $act = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument $run -WorkingDirectory $dir
  $set = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -RestartCount 5 -RestartInterval (New-TimeSpan -Minutes 10) -ExecutionTimeLimit (New-TimeSpan -Minutes 30)
  Register-ScheduledTask -TaskName 'Каса - панель кав''ярні' -Action $act -Trigger @((New-ScheduledTaskTrigger -Daily -At '20:10'), (New-ScheduledTaskTrigger -Daily -At '00:00')) -Settings $set -Force | Out-Null
}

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
    # SNAPSHOT бачить лише збережене і ніколи не чекає на відкритий у касі чек
    $text = "SET TRANSACTION READ ONLY ISOLATION LEVEL SNAPSHOT;`r`nSET HEADING OFF;`r`n$sql`r`nCOMMIT;`r`n"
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
# завжди читаємо рік, щоб звірка чеків була однаковою; у панель ідуть лише останні дні
if (-not $Days) { $Days = 390 }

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

# ---------- Підкова XE: чеки в INVOICE03, рядки в DEALERSHIP03 ----------
function Export-XE {
  $name = & $clean 'c.text' 250; $group = & $clean 't.text' 250; $card = & $clean 'd.text' 50
  $n = { param($f) "coalesce($f,0)" }
  # день продажу: коли чек відкрили. Каса ставить чеку дату закриття, тож учорашній незакритий чек інакше потрапив би в сьогодні.
  # Продажі після опівночі (до 5:00) лишаються в дні зміни.
  $made = 'cast(i.lastcreate as date)'
  $day = "case when i.lastcreate is null or $made>i.iddate or $made<i.iddate-3 then i.iddate when extract(hour from i.lastcreate)<5 and j.iddateopen=$made-1 then j.iddateopen else $made end"
  $raw = Invoke-Sql $cfg @"
select '~'||coalesce(l.idcommodity,0)||';'||($day)||';'||coalesce(extract(hour from i.lastcreate)||':'||lpad(extract(minute from i.lastcreate),2,'0'),'')||';'||i.idkey||';'||$(& $n 'i.idsave')||';'||$(& $n 'i.saleamount')||';'||$(& $n 'i.invoicediscount')||';'||
 $name||';'||$group||';'||$(& $n 'l.quantity')||';'||$(& $n 'l.quantityback')||';'||$(& $n 'l.saleprice')||';'||$(& $n 'l.salepricedoc')||';'||$(& $n 'l.salepricediscount')||';'||$(& $n 'l.quantityfactor')||';'||
 $card||';'||right(trim(coalesce(d.phone,'')),4)||';'||coalesce(l.isgo,-1)||';'||iif(trim(coalesce(l.xf_reason,''))='',0,1)||';'||iif(l.idparent is null or l.idparent=l.idkey or l.idparent=0,0,1)||';'||coalesce(i.idcashjornal,0)||';'||iif(l.idkey is null,0,1)||';'||(coalesce(i.bankamount1,0)+coalesce(i.bankamount2,0))||';'||iif(coalesce(i.idcustomer,0)=0,0,1)
from invoice03 i
 left join dealership03 l on l.idinvoice03=i.idkey
 left join commodity c on c.idkey=l.idcommodity
 left join commoditytree t on t.idkey=c.idcommoditytree
 left join discountcard d on d.idkey=i.iddiscountcard
 left join cashjornal j on j.idkey=i.idcashjornal
where i.iddate>=current_date-$Days
order by i.iddate,i.idkey,l.idkey;
"@
  if (-not $raw.Count) { return $null }
  $inv = [Globalization.CultureInfo]::InvariantCulture
  $num = { param($x) [double]::Parse($x, $inv) }
  $lines = foreach ($l in $raw) {
    $p = $l.Split(';'); if ($p.Count -ne 24) { throw "Неочікуваний рядок бази, полів: $($p.Count)" }
    New-Object PSObject -Property @{ Id = $p[0]; D = $p[1]; H = $p[2]; R = $p[3]; Save = $p[4]; Sum = (& $num $p[5]); Pct = (& $num $p[6]); Item = $p[7]; Cat = $p[8]; Q = (& $num $p[9]); Back = (& $num $p[10])
      P = (& $num $p[11]); Doc = (& $num $p[12]); Dis = (& $num $p[13]); F = (& $num $p[14]); G = $p[15]; T = $p[16]; Go = $p[17]; Why = $p[18]; Kid = $p[19]; Shift = $p[20]; Has = $p[21]; Bank = (& $num $p[22]); Cust = $p[23] }
  }
  $sums = @{}; $stat = @{}; $shiftOf = @{}
  foreach ($l in $lines) { $sums[$l.R] = $l.Sum; $stat[$l.R] = $l.Save; $shiftOf[$l.R] = $l.Shift }
  # оплата чека: карткою стільки, скільки провів термінал; решта чека на клієнта або готівка
  $pay = @{}
  foreach ($l in $lines) { if (-not $pay.ContainsKey($l.R)) { $b = [Math]::Max(0.0, [Math]::Min($l.Bank, $l.Sum)); $o = 0.0; if ($l.Cust -eq '1') { $o = $l.Sum - $b }; $pay[$l.R] = @($b, $o) } }
  $report = @()

  # які статуси чеків каса вважає продажем: сума чеків зміни має дорівнювати готівці + картці
  $cash = @{}
  $drawer = @{}
  foreach ($x in (Invoke-Sql $cfg "select '~'||idkey||';'||(coalesce(amountsale,0)+coalesce(amountcreditcard,0))||';'||coalesce(amountnopay,0)||';'||coalesce(amountcreditcard,0)||';'||coalesce(amountsale,0)||';'||coalesce(iddateopen,'') from cashjornal where iddateopen>=current_date-$Days;")) { $p = $x.Split(';'); $cash[$p[0]] = @((& $num $p[1]), (& $num $p[2])); $drawer[$p[0]] = @((& $num $p[3]), (& $num $p[4]), $p[5]) }
  $good = @('-1', '1'); $bestSet = -1; $script:shiftText = ''
  foreach ($set in @(@('-1', '1'), @('-1', '1', '2'), @('-1', '1', '0'), @('-1', '1', '2', '0'))) {
    $acc = @{}; foreach ($x in $sums.Keys) { if ($set -contains $stat[$x]) { $acc[$shiftOf[$x]] = [double]$acc[$shiftOf[$x]] + $sums[$x] } }
    $h1 = 0; $h2 = 0; $cnt = 0
    foreach ($x in $cash.Keys) { if ($acc.ContainsKey($x)) { $cnt++; if ([Math]::Abs($acc[$x] - $cash[$x][0]) -le 1) { $h1++ }; if ([Math]::Abs($acc[$x] - $cash[$x][0] - $cash[$x][1]) -le 1) { $h2++ } } }
    $report += "статуси $($set -join ','): змін $cnt, збіглося з готівка+картка $h1, ще й без оплати $h2"
    $h = [Math]::Max($h1, $h2); if ($h -gt $bestSet) { $bestSet = $h; $good = $set; $script:shiftText = "$h з $cnt" }
  }
  # звірка оплат: картка і готівка за чеками зміни проти самої зміни
  $pc = @{}; $pg = @{}; $n0 = 0; $n1 = 0
  foreach ($x in $sums.Keys) { if ($good -contains $stat[$x]) { $s = $shiftOf[$x]; $pc[$s] = [double]$pc[$s] + $pay[$x][0]; $pg[$s] = [double]$pg[$s] + $sums[$x] - $pay[$x][0] - $pay[$x][1] } }
  foreach ($x in $drawer.Keys) { if ($pc.ContainsKey($x)) { $n0++; if ([Math]::Abs($pc[$x] - $drawer[$x][0]) -le 1 -and [Math]::Abs($pg[$x] - $drawer[$x][1]) -le 1) { $n1++ } } }
  $off = @{}; $bad = @{}; $dayOf = @{}; foreach ($l in $lines) { if ($good -contains $l.Save -and $l.Sum -gt 0) { $dayOf[$l.R] = $l.D } }
  foreach ($x in $dayOf.Keys) { $s = $shiftOf[$x]; if ($drawer.ContainsKey($s)) { $off[$s] = 1; if ($dayOf[$x] -ne $drawer[$s][2]) { $bad[$s] = [double]$bad[$s] + $sums[$x] } } }
  $script:dayText = "$($off.Count - $bad.Count) з $($off.Count)"; $report += "дні: змін, у яких усі чеки того самого дня: $($script:dayText)"
  foreach ($s in @($bad.Keys | Sort-Object { $drawer[$_][2] } | Select-Object -Last 12)) { $report += "  зміна від $($drawer[$s][2]): чеки іншого дня на $([Math]::Round($bad[$s], 2))" }
  $script:payText = "$n1 з $n0"; $report += "картка і готівка: змін збіглося $n1 з $n0"
  $all = $lines; $save = @{}; foreach ($l in $all) { $save[$l.Save] = 1 + $save[$l.Save] }
  $lines = @($lines | Where-Object { $good -contains $_.Save })
  $open = 0.0; foreach ($x in $sums.Keys) { if ($good -notcontains $stat[$x]) { $open += $sums[$x] } }

  # яка ціна є підсумковою і які рядки скасовані: сума рядків має давати суму чека, яку записала сама каса
  $formulas = [ordered]@{
    'ціна документа' = { param($l) $l.Doc * $l.Q }
    'ціна продажу' = { param($l) $l.P * $l.Q }
    'ціна продажу мінус % чека' = { param($l) $l.P * $l.Q * (1 - $l.Pct / 100) }
    'ціна документа мінус % чека' = { param($l) $l.Doc * $l.Q * (1 - $l.Pct / 100) }
    'ціна мінус % рядка' = { param($l) $l.P * $l.Q * (1 - $l.Dis / 100) }
  }
  function Hits($f, $set) {
    $acc = @{}; $need = @{}
    foreach ($l in $lines) { if ($l.Has -eq '1') { $need[$l.R] = 1 } }
    foreach ($l in $set) { $acc[$l.R] = [double]$acc[$l.R] + (& $f $l) }
    $hit = 0; foreach ($x in $need.Keys) { if ([Math]::Abs([double]$acc[$x] - $sums[$x]) -le 0.99) { $hit++ } }
    return @($hit, $need.Count)
  }
  $use = @($lines | Where-Object { $_.Has -eq '1' }); $best = 'ціна документа'
  $x = Hits $formulas[$best] $use; $bestHit = $x[0]; $of = [Math]::Max(1, $x[1]); $report += "усі рядки: збіглося $bestHit з $of чеків"
  $drops = [ordered]@{ 'без ISGO=2' = { $_.Go -ne '2' }; 'без рядків із причиною' = { $_.Why -eq '0' }; 'без ISGO=0' = { $_.Go -ne '0' }; 'без дочірніх' = { $_.Kid -eq '0' } }
  $applied = @()
  foreach ($k in $drops.Keys) {
    $try = @($use | Where-Object $drops[$k]); $x = Hits $formulas[$best] $try
    $report += "$k`: рядків $($use.Count - $try.Count), збіглося $($x[0]) з $of"
    if ($x[0] -gt $bestHit) { $use = $try; $bestHit = $x[0]; $applied += $k }
  }
  foreach ($k in $formulas.Keys) {
    $x = Hits $formulas[$k] $use; $report += "$k`: збіглося $($x[0]) з $of"
    if ($x[0] -gt $bestHit) { $best = $k; $bestHit = $x[0] }
  }
  $script:quality = $bestHit / $of; $f = $formulas[$best]
  # у решті чеків підганяємо рядки під суму чека, щоб виручка дорівнювала касовій
  $acc = @{}; foreach ($l in $use) { $acc[$l.R] = [double]$acc[$l.R] + (& $f $l) }
  $fix = @{}; $moved = 0.0; $bare = 0.0; $seen = @{}
  foreach ($l in $lines) {
    if ($seen[$l.R]) { continue }; $seen[$l.R] = 1; $got = [double]$acc[$l.R]
    if ($got -gt 0) { $fix[$l.R] = 1.0; if ([Math]::Abs($got - $l.Sum) -ge 0.005) { $fix[$l.R] = $l.Sum / $got; $moved += [Math]::Abs($got - $l.Sum) } }
    elseif ($l.Sum -gt 0) {
      $bare += $l.Sum
      $use += New-Object PSObject -Property @{ Id = '0'; D = $l.D; H = $l.H; R = $l.R; Sum = $l.Sum; Item = 'Чек без переліку страв'; Cat = ''; Q = 1.0; Back = 0.0; P = $l.Sum; Doc = $l.Sum; Dis = 0.0; Pct = 0.0; G = $l.G; T = $l.T }
      $fix[$l.R] = 1.0
    }
  }
  $use = @($use | Sort-Object D, { [int64]$_.R })
  $lines = $use

  # собівартість: техкарта, далі склад комплекту, далі закупівельна ціна; якщо чогось бракує, порожньо
  $buy = @{}; $recipe = @{}; $parts = @{}
  try {
    foreach ($l in (Invoke-Sql $cfg "select '~'||idkey||';'||deliveryprice from commodity where deliveryprice>0;")) { $p = $l.Split(';'); $buy[$p[0]] = & $num $p[1] }
    foreach ($l in (Invoke-Sql $cfg "select '~'||idcommodity||';'||cast(avg(cast(costprice as double precision)) as numeric(15,4)) from remainder where iddocumenttype=1 and costprice>0 and iddate>=current_date-180 group by idcommodity;")) { $p = $l.Split(';'); $buy[$p[0]] = & $num $p[1] }
    foreach ($l in (Invoke-Sql $cfg "select '~'||t.id_xf_menu_list||';'||b.idcommodity||';'||coalesce(b.quantity_brutto,0)||';'||iif(coalesce(t.quantitycount,0)=0,1,t.quantitycount) from xf_menu_calc_title t join xf_menu_calc b on b.id_xf_menu_title=t.idkey where t.idtype=0 and t.idkey=(select first 1 q.idkey from xf_menu_calc_title q where q.id_xf_menu_list=t.id_xf_menu_list and q.idtype=0 and q.iddate<=current_date order by q.iddate desc,q.idkey desc);")) {
      $p = $l.Split(';'); if (-not $recipe[$p[0]]) { $recipe[$p[0]] = @() }; $recipe[$p[0]] += , @($p[1], ((& $num $p[2]) / (& $num $p[3]))) }
    foreach ($l in (Invoke-Sql $cfg "select '~'||idparent||';'||idcommodity||';'||coalesce(quantity,0) from commoditycomplex where idparent is not null;")) {
      $p = $l.Split(';'); if (-not $parts[$p[0]]) { $parts[$p[0]] = @() }; $parts[$p[0]] += , @($p[1], (& $num $p[2])) }
  } catch { Write-Host 'Собівартість прочитати не вдалося, вивантажую без неї.' -ForegroundColor Yellow; $buy = @{}; $recipe = @{}; $parts = @{} }
  $memo = @{}
  function Cost($id, $deep) {
    if ($memo.ContainsKey($id)) { return $memo[$id] }
    if ($deep -gt 6) { return $null }
    $list = $recipe[$id]; if (-not $list) { $list = $parts[$id] }
    $res = $null
    if ($list) { $res = 0.0; foreach ($x in $list) { $c = Cost $x[0] ($deep + 1); if ($null -eq $c) { $res = $null; break }; $res += $c * $x[1] } }
    elseif ($buy.ContainsKey($id)) { $res = $buy[$id] }
    $memo[$id] = $res
    return $res
  }

  $script:csvRows = New-Object Collections.Generic.List[string]
  $script:byDay = [ordered]@{}; $script:total = 0.0; $backs = 0.0; $check = @{}; $seen = @{}; $run = @{}; $script:payDay = [ordered]@{}
  foreach ($l in $lines) {
    $a = (& $f $l) * $fix[$l.R]; $q = $l.Q; $full = $l.P * $l.Q
    if ($l.Back -gt 0 -and $q -gt 0) { $k = [Math]::Max(0.0, ($q - $l.Back) / $q); $backs += $a * (1 - $k); $a *= $k; $full *= $k; $q *= $k }
    if (-not $seen[$l.R]) { $seen[$l.R] = 1; $check[$l.D] = [double]$check[$l.D] + $l.Sum }
    if ($q -eq 0 -or $l.Sum -eq 0) { continue }
    $u = Cost $l.Id 0; $cost = ''; if ($null -ne $u -and $u -gt 0) { $cost = ($u * $q).ToString('0.00', $inv) }
    $a = [Math]::Round($a, 2); $script:total += $a; $script:byDay[$l.D] = [double]$script:byDay[$l.D] + $a
    # частка картки і клієнта в рядку: наростаючим підсумком, щоб сума по чеку була точною
    $was = [double]$run[$l.R]; $run[$l.R] = $was + $a; $part = foreach ($m in $pay[$l.R]) { [Math]::Round($m * [Math]::Min(1.0, $run[$l.R] / $l.Sum), 2) - [Math]::Round($m * [Math]::Min(1.0, $was / $l.Sum), 2) }
    if (-not $script:payDay.Contains($l.D)) { $script:payDay[$l.D] = @(0.0, 0.0) }; $script:payDay[$l.D] = @(($script:payDay[$l.D][0] + $part[0]), ($script:payDay[$l.D][1] + $part[1]))
    $script:csvRows.Add((@($l.D, $l.H, $l.R, $l.Item, $l.Cat, $q.ToString('0.###', $inv), $a.ToString('0.00', $inv), ([Math]::Max(0.0, $full - $a)).ToString('0.00', $inv), $cost, $l.G, $l.T, $part[0].ToString('0.00', $inv), $part[1].ToString('0.00', $inv)) -join ';'))
  }

  # контроль: лише підсумки, без страв і гостей
  $t = @("версія 10; днів: $Days; чеків: $($sums.Count); рядків: $($lines.Count); формула: $best; пропущено: $($applied -join ', '); статуси: $($good -join ','); змін збіглося: $($script:shiftText); повернення: $([Math]::Round($backs, 2)); підігнано: $([Math]::Round($moved, 2)); без страв: $([Math]::Round($bare, 2)); не враховано чеків на: $([Math]::Round($open, 2))") + $report
  $t += 'IDSAVE (рядків): ' + (($save.Keys | ForEach-Object { "$_=$($save[$_])" }) -join ', ')
  $with = @($lines | Where-Object { $null -ne $memo[$_.Id] }).Count; $t += "рядків із собівартістю: $with"
  $t += 'дата; у файлі; за сумами чеків'
  foreach ($d in @($script:byDay.Keys | Select-Object -Last 14)) { $t += "$d; $([Math]::Round($script:byDay[$d], 2)); $([Math]::Round($check[$d], 2))" }
  try {
    $t += 'зміна: відкрита; закрита; готівка; картка; без оплати; фіск. готівка; фіск. картка; фіск.2 готівка; фіск.2 картка; чеки -1; чеки 0; чеки 2'
    $t += Invoke-Sql $cfg "select first 21 '~'||coalesce(c.iddateopen,'')||'; '||coalesce(c.iddateclose,'')||'; '||coalesce(c.amountsale,0)||'; '||coalesce(c.amountcreditcard,0)||'; '||coalesce(c.amountnopay,0)||'; '||coalesce(c.amountfiscalsale,0)||'; '||coalesce(c.amountfiscalcredit,0)||'; '||coalesce(c.amountfiscalsale2,0)||'; '||coalesce(c.amountfiscalcredit2,0)||'; '||(select coalesce(sum(i.saleamount),0) from invoice03 i where i.idcashjornal=c.idkey and i.idsave=-1)||'; '||(select coalesce(sum(i.saleamount),0) from invoice03 i where i.idcashjornal=c.idkey and i.idsave=0)||'; '||(select coalesce(sum(i.saleamount),0) from invoice03 i where i.idcashjornal=c.idkey and i.idsave=2) from cashjornal c order by c.idkey desc;"
    $t += 'оплата по днях: дата; сума чеків; AMOUNTPAY; PAY1; PAY2; BANK1; BANK2; AVANS; чеків з вибраною карткою на суму; чеків на клієнта на суму'
    $t += Invoke-Sql $cfg "select first 14 '~'||iddate||'; '||coalesce(sum(saleamount),0)||'; '||coalesce(sum(amountpay),0)||'; '||coalesce(sum(amountpay1),0)||'; '||coalesce(sum(amountpay2),0)||'; '||coalesce(sum(bankamount1),0)||'; '||coalesce(sum(bankamount2),0)||'; '||coalesce(sum(amountavans),0)||'; '||coalesce(sum(iif(trim(coalesce(idcreditcard,''))='',0,saleamount)),0)||'; '||coalesce(sum(iif(idcustomer is null,0,saleamount)),0) from invoice03 where idsave=-1 group by iddate order by iddate desc;"
    $t += 'статуси чеків: IDSAVE; IDFINISH; ISZPRINT; кількість; сума'
    $t += Invoke-Sql $cfg "select '~'||coalesce(idsave,-1)||'; '||coalesce(idfinish,-1)||'; '||coalesce(iszprint,-1)||'; '||count(*)||'; '||coalesce(sum(saleamount),0) from invoice03 where iddate>=current_date-$Days group by idsave,idfinish,iszprint;"
    $t += 'ISGO рядків: значення; кількість'
    $t += Invoke-Sql $cfg "select '~'||coalesce(l.isgo,-1)||'; '||count(*) from dealership03 l group by l.isgo;"
  } catch { $t += "$_" }
  [IO.File]::WriteAllLines((Join-Path $here 'kontrol.txt'), [string[]]$t, (New-Object Text.UTF8Encoding($true)))
  return $true
}

$isXE = $false; $quality = 1.0
try { $isXE = (Invoke-Sql $cfg "select first 1 '~1' from invoice03 where not exists(select 1 from xf_invoice);").Count -gt 0 } catch {}
if ($isXE) {
  try { $okXE = Export-XE } catch { Save-Structure "xe: $_ $($_.InvocationInfo.ScriptLineNumber)" }
  if (-not $okXE) { Save-Structure "xe: 0 rows for $Days days" }
} else {
try { $rows = Invoke-Sql $cfg $sales } catch { Save-Structure "sales: $_" }
if (-not $rows.Count) { Save-Structure "0 rows for $Days days" }

$unit = @{}; $inv = [Globalization.CultureInfo]::InvariantCulture
try { foreach ($l in (Invoke-Sql $cfg $costs)) { $p = $l.Split(';'); $unit[$p[0]] = [double]::Parse($p[1], $inv) } }
catch { Write-Host 'Собівартість з техкарт прочитати не вдалося, вивантажую без неї.' -ForegroundColor Yellow }

}
$csv = New-Object Collections.Generic.List[string]
$csv.Add('Дата;Час;Номер чека;Товар;Категорія;Кількість;Сума після знижки;Знижка;Собівартість;Гість;Телефон;Карткою;На рахунок клієнта')
if ($isXE) { $csv.AddRange($csvRows); $rows = $csvRows } else {
$total = 0.0; $byDay = [ordered]@{}
foreach ($l in $rows) {
  $p = $l.Split(';'); if ($p.Count -ne 11) { Fail "Неочікуваний рядок бази: $l" }
  $k = ''; if ($unit.ContainsKey($p[0])) { $k = ($unit[$p[0]] * [double]::Parse($p[6], $inv)).ToString('0.00', $inv) }
  $a = [double]::Parse($p[7], $inv); $total += $a; $byDay[$p[1]] = [double]$byDay[$p[1]] + $a
  $csv.Add(($p[1..8] + $k + $p[9..10] + '' + '') -join ';')
}
}
if ($Auto -or $Setup) {
  try { $sent = Send-Panel $csv ([bool]$Setup); Write-Log "надіслано днів: $sent" } catch { Fail "Не вдалося надіслати в панель: $_" }
  if ($Setup) {
    try { Install-Daily } catch { Fail "Дані надіслано, але автозапуск не ввімкнувся: $_" }
    Write-Host ''; Write-Host "Готово: надіслано днів: $sent. Щодня о 20:10 і 00:00 каса надсилатиме продажі сама." -ForegroundColor Green
    if ($isXE) {
      Write-Host "Дні збігаються зі змінами: $dayText."
      Write-Host "Картка і готівка: змін збіглося $payText. Останні дні:"
      foreach ($d in @($byDay.Keys | Select-Object -Last 5)) { $x = $payDay[$d]; Write-Host ("  {0}   готівка {1:N2}   картка {2:N2}   на клієнта {3:N2}" -f $d, ($byDay[$d] - $x[0] - $x[1]), $x[0], $x[1]) }
    }
  }
  exit 0
}
$file = Join-Path $here ("prodazhi_{0:yyyy-MM-dd}.csv" -f (Get-Date))
[IO.File]::WriteAllLines($file, $csv, (New-Object Text.UTF8Encoding($true)))

Write-Host ''
Write-Host ("Готово: {0} рядків, виручка {1:N2} грн" -f $rows.Count, $total) -ForegroundColor Green
Write-Host 'Останні дні (звірте зі Z-звітом):'
foreach ($d in @($byDay.Keys | Select-Object -Last 5)) { Write-Host ("  {0}   {1:N2}" -f $d, $byDay[$d]) }
if ($isXE) { Write-Host "Зміни, що збіглися з готівкою та карткою: $shiftText" }
if ($quality -lt 0.95) { Write-Host ("Увага: страви збіглися лише у {0:P0} чеків. Надішліть Claude файл kontrol.txt." -f $quality) -ForegroundColor Yellow }
Write-Host "Файл: $file"
if (-not $Auto) { try { Start-Process explorer.exe "/select,`"$file`"" } catch {} }
