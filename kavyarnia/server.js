import { mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { openDb } from './db.js';
import { createApp, hashPass } from './app.js';
import { turboSms } from './sms.js';

const E = process.env;
const die = m => { console.error(m); process.exit(1); };
const dir = E.DATA_DIR || './data', port = Number(E.PORT || 3000);
const baseUrl = E.BASE_URL || die('Задайте BASE_URL, напр. https://kava.example.ua');
if (!baseUrl.startsWith('https://') && !/^http:\/\/localhost(:|$|\/)/.test(baseUrl)) die('BASE_URL має починатися з https://');

const db = openDb(join(dir, 'kava.db'));

if (!db.get("SELECT 1 x FROM staff WHERE role='owner'")) {
  if (!E.OWNER_LOGIN || (E.OWNER_PASSWORD ?? '').length < 10) die('Перший запуск: задайте OWNER_LOGIN і OWNER_PASSWORD (від 10 символів)');
  db.run("INSERT INTO staff (login, name, pass, role) VALUES (?,?,?,'owner')", E.OWNER_LOGIN.trim().toLowerCase(), E.OWNER_NAME || 'Власник', await hashPass(E.OWNER_PASSWORD));
  console.log('Створено власника:', E.OWNER_LOGIN);
} else if (E.OWNER_RESET === '1') {
  if ((E.OWNER_PASSWORD ?? '').length < 10) die('OWNER_PASSWORD: від 10 символів');
  const o = db.get("SELECT id, login FROM staff WHERE role='owner' ORDER BY id LIMIT 1");
  db.run('UPDATE staff SET pass=? WHERE id=?', await hashPass(E.OWNER_PASSWORD), o.id);
  db.run('DELETE FROM sessions WHERE staff=?', o.id);
  console.log(`Пароль власника «${o.login}» змінено. Приберіть OWNER_RESET.`);
}

let sendSms = null;
if (E.TURBOSMS_TOKEN && E.TURBOSMS_SENDER) sendSms = turboSms({ token: E.TURBOSMS_TOKEN, sender: E.TURBOSMS_SENDER });
else if (baseUrl.startsWith('http://localhost')) sendSms = async (p, t) => console.log(`[SMS ${p}] ${t}`);
else console.warn('УВАГА: SMS не налаштовано (TURBOSMS_TOKEN, TURBOSMS_SENDER). Гості не зможуть увійти.');

const { server, tick } = createApp({ db, baseUrl, sendSms, trustProxy: E.TRUST_PROXY === '1', smsPerDay: Number(E.SMS_PER_DAY || 300) });

function backup() {
  const d = join(dir, 'backups'); mkdirSync(d, { recursive: true });
  const f = join(d, `kava-${new Date().toISOString().slice(0, 10)}.db`);
  if (existsSync(f)) return;
  db.raw.prepare('VACUUM INTO ?').run(f);
  for (const old of readdirSync(d).filter(x => /^kava-.*\.db$/.test(x)).sort().slice(0, -7)) rmSync(join(d, old));
}
const hourly = async () => { try { backup(); await tick(); } catch (e) { console.error(e); } };
setInterval(hourly, 3600_000); hourly();

server.listen(port, () => console.log(`Кав'ярня працює: порт ${port}, адреса ${baseUrl}`));
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { server.close(() => { db.close(); process.exit(0); }); server.closeIdleConnections(); setTimeout(() => process.exit(0), 5000).unref(); });
