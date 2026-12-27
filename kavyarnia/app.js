import http from 'node:http';
import { createHash, createHmac, randomBytes, randomInt, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { readFileSync } from 'node:fs';
import webpush from 'web-push';

const MIN = 60_000, HOUR = 60 * MIN, DAY = 24 * HOUR;
const QR_STEP = 30_000;
const kdf = promisify(scrypt);
const sha = s => createHash('sha256').update(s).digest('hex');
const same = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

export async function hashPass(p) { const s = randomBytes(16); return s.toString('hex') + ':' + (await kdf(p, s, 32)).toString('hex'); }
async function checkPass(p, stored) { const [s, h] = stored.split(':'); return timingSafeEqual(await kdf(p, Buffer.from(s, 'hex'), 32), Buffer.from(h, 'hex')); }
const DUMMY = await hashPass(randomBytes(8).toString('hex'));

class Fail extends Error { constructor(status, msg, extra) { super(msg); this.status = status; this.extra = extra; } }
const fail = (s, m, x) => { throw new Fail(s, m, x); };

export function normPhone(v) {
  let d = String(v ?? '').replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (d.length === 10 && d[0] === '0') d = '38' + d;
  return /^380\d{9}$/.test(d) ? '+' + d : null;
}
const text = (v, max, label) => {
  const s = typeof v === 'string' ? v.trim().replace(/\s+/g, ' ') : '';
  if (label && !s) fail(400, `Заповніть поле «${label}»`);
  if (s.length > max) fail(400, `Задовго: до ${max} символів`);
  return s;
};
const int = (v, lo, hi, label) => Number.isInteger(v) && v >= lo && v <= hi ? v : fail(400, `«${label}»: число від ${lo} до ${hi}`);

const SHOP = { name: "Моя кав'ярня", reward: 'Безкоштовна кава', need: 5, silverAt: 10, silverPct: 5, goldAt: 20, goldPct: 10, contact: '' };

// Сервер надсилає запити лише на справжні push-служби, а не на довільну адресу від клієнта.
const PUSH_HOST = /^(fcm\.googleapis\.com|([a-z0-9-]+\.)+push\.services\.mozilla\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)+notify\.windows\.com)$/;

const FILES = {
  '/': 'index.html', '/staff': 'staff.html', '/privacy': 'privacy.html', '/sw.js': 'sw.js', '/manifest.webmanifest': 'manifest.webmanifest',
  '/style.css': 'style.css', '/common.js': 'common.js', '/guest.js': 'guest.js', '/staff.js': 'staff.js', '/privacy.js': 'privacy.js',
  '/icon-192.png': 'icon-192.png', '/icon-512.png': 'icon-512.png',
  '/vendor/qrcode.js': 'vendor/qrcode.js', '/vendor/jsQR.js': 'vendor/jsQR.js',
  ...Object.fromEntries(['unbounded', 'rubik'].flatMap(f => ['cyrillic', 'latin'].map(s => [`/fonts/${f}-${s}.woff2`, `fonts/${f}-${s}.woff2`]))),
};
const TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };

/**
 * @param {object} o
 * @param o.db        база з db.js
 * @param o.baseUrl   публічна адреса, напр. https://kava.example.ua
 * @param o.sendSms   async (phone, text) або null, якщо SMS не налаштовано
 * @param o.trustProxy чи довіряти X-Forwarded-For від свого проксі
 */
export function createApp({ db, baseUrl, sendSms, trustProxy = false, smsPerDay = 300, now = Date.now, push = webpush, tz = 'Europe/Kyiv', log = console }) {
  const origin = new URL(baseUrl).origin, secure = origin.startsWith('https:');
  const secret = db.meta('secret', () => randomBytes(32).toString('hex'));
  const vapid = JSON.parse(db.meta('vapid', () => JSON.stringify(webpush.generateVAPIDKeys())));
  const files = Object.fromEntries(Object.entries(FILES).map(([u, f]) => [u, { body: readFileSync(new URL('./public/' + f, import.meta.url)), type: TYPE[f.split('.').pop()] }]));
  const shop = () => ({ ...SHOP, ...JSON.parse(db.meta('shop') ?? '{}') });

  /* ---------- обмеження частоти ---------- */
  const hits = (k, win) => db.get('SELECT count(*) n FROM hits WHERE k=? AND t>?', k, now() - win).n;
  const hit = k => db.run('INSERT INTO hits VALUES (?,?)', k, now());
  const limit = (k, max, win, msg = 'Забагато спроб. Спробуйте пізніше') => { if (hits(k, win) >= max) fail(429, msg); };

  /* ---------- сесії ---------- */
  const COOKIE = { guest: 'kg', staff: 'ks' };
  const cookie = (kind, v, age) => `${COOKIE[kind]}=${v}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${secure ? '; Secure' : ''}`;
  function start(c, kind, id) {
    const tok = randomBytes(32).toString('base64url'), age = kind === 'guest' ? 365 * DAY : 14 * DAY;
    db.run(`INSERT INTO sessions (hash, ${kind}, exp) VALUES (?,?,?)`, sha(tok), id, now() + age);
    c.res.setHeader('set-cookie', cookie(kind, tok, age / 1000));
  }
  const token = (c, kind) => new RegExp(`(?:^|; )${COOKIE[kind]}=([\\w-]+)`).exec(c.req.headers.cookie ?? '')?.[1];
  function who(c, kind) {
    const t = token(c, kind);
    if (!t) return null;
    return db.get(`SELECT x.* FROM sessions s JOIN ${kind === 'guest' ? 'guests' : 'staff'} x ON x.id=s.${kind} WHERE s.hash=? AND s.exp>?`, sha(t), now()) ?? null;
  }
  const needGuest = c => who(c, 'guest') ?? fail(401, 'Увійдіть знову');
  const needStaff = c => { const s = who(c, 'staff'); return s?.active ? s : fail(401, 'Увійдіть знову'); };
  const needOwner = c => { const s = needStaff(c); return s.role === 'owner' ? s : fail(403, 'Це може лише власник'); };
  const end = (c, kind) => { const t = token(c, kind); if (t) db.run('DELETE FROM sessions WHERE hash=?', sha(t)); c.res.setHeader('set-cookie', cookie(kind, '', 0)); };

  /* ---------- картка ---------- */
  function card(g, s = shop()) {
    const v = db.get(`SELECT count(*) n, coalesce(sum(kind='gift'),0) gifts, max(t) last FROM visits WHERE guest=?`, g.id);
    const lvl = v.n >= s.goldAt ? { level: 'Золото', pct: s.goldPct } : v.n >= s.silverAt ? { level: 'Срібло', pct: s.silverPct, next: s.goldAt, nextName: 'золота' } : { level: '', pct: 0, next: s.silverAt, nextName: 'срібла' };
    return { name: g.name, usual: g.usual, stamps: Math.min(g.stamps, s.need), visits: v.n, gifts: v.gifts, last: v.last, ...lvl };
  }
  const staffCard = g => ({ id: g.id, tail: g.phone.slice(-4), ...card(g) });
  const guestById = id => db.get('SELECT * FROM guests WHERE id=?', Number.isInteger(id) ? id : -1) ?? fail(404, 'Гостя не знайдено');

  /* ---------- QR: код живе до хвилини, тож знімок екрана не спрацює ---------- */
  const sign = (id, step) => createHmac('sha256', secret).update(`qr:${id}:${step}`).digest('base64url').slice(0, 16);
  const qrFor = id => { const st = Math.floor(now() / QR_STEP); return { token: `KAVA.${id}.${st}.${sign(id, st)}`, left: QR_STEP - now() % QR_STEP }; };
  function qrRead(t) {
    const m = /^KAVA\.(\d{1,12})\.(\d{1,12})\.([\w-]{16})$/.exec(String(t ?? ''));
    if (!m) fail(400, 'Це не картка кав\'ярні');
    if (!same(sign(m[1], m[2]), m[3])) fail(400, 'Це не картка кав\'ярні');
    const d = Math.floor(now() / QR_STEP) - Number(m[2]);
    if (d < 0 || d > 1) fail(400, 'Код застарів. Попросіть гостя відкрити QR ще раз');
    return guestById(Number(m[1]));
  }

  /* ---------- сповіщення ---------- */
  async function notify(guestIds, msg) {
    const body = JSON.stringify(msg), subs = [];
    for (const id of guestIds) subs.push(...db.all('SELECT * FROM push WHERE guest=?', id));
    let sent = 0;
    const work = async () => {
      for (let s; (s = subs.pop());) try {
        await push.sendNotification(JSON.parse(s.sub), body, { TTL: 12 * 3600, timeout: 10_000, vapidDetails: { subject: secure ? origin : 'mailto:admin@example.com', publicKey: vapid.publicKey, privateKey: vapid.privateKey } });
        sent++;
      } catch (e) {
        if (e.statusCode === 404 || e.statusCode === 410) db.run('DELETE FROM push WHERE endpoint=?', s.endpoint);
        else log.error('push:', e.statusCode ?? e.message);
      }
    };
    await Promise.all(Array.from({ length: 10 }, work));
    return sent;
  }

  const AUD = { all: () => true, sleep: (c, g) => now() - (c.last ?? g.created) >= 7 * DAY, almost: (c, g, s) => c.stamps === s.need - 1 };
  const audience = k => { const s = shop(), f = Object.hasOwn(AUD, k) ? AUD[k] : fail(400, 'Невідома аудиторія'); return db.all("SELECT * FROM guests WHERE name<>''").filter(g => f(card(g, s), g, s)); };

  /* ---------- маршрути ---------- */
  const R = {
    'GET /api/shop': () => { const { name, reward, need, contact } = shop(); return { name, reward, need, contact }; },

    async 'POST /api/auth/code'(c) {
      const phone = normPhone(c.body.phone) ?? fail(400, 'Перевірте номер: потрібен український, напр. 067 123 45 67');
      if (!sendSms) fail(503, 'Вхід через SMS ще не налаштовано');
      limit('sms:' + phone, 1, MIN, 'Код уже надіслано. Новий можна попросити за хвилину');
      limit('sms:' + phone, 5, DAY, 'Забагато кодів на цей номер. Спробуйте завтра');
      limit('smsip:' + c.ip, 20, HOUR);
      limit('smsall', smsPerDay, DAY, 'Зараз не можемо надіслати SMS. Зверніться до баристи');
      for (const k of ['sms:' + phone, 'smsip:' + c.ip, 'smsall']) hit(k);
      const code = String(randomInt(1e6)).padStart(6, '0');
      db.run('INSERT INTO codes VALUES (?,?,0,?) ON CONFLICT(phone) DO UPDATE SET hash=excluded.hash, tries=0, exp=excluded.exp', phone, createHmac('sha256', secret).update(phone + code).digest('hex'), now() + 5 * MIN);
      try { await sendSms(phone, `${code} - ваш код для картки «${shop().name}». Нікому його не кажіть.`); }
      catch (e) { log.error('sms:', e.message); fail(502, 'Не вдалося надіслати SMS. Спробуйте за хвилину'); }
      return { ok: true };
    },

    'POST /api/auth/verify'(c) {
      const phone = normPhone(c.body.phone) ?? fail(400, 'Перевірте номер');
      limit('verip:' + c.ip, 60, HOUR); hit('verip:' + c.ip);
      const r = db.get('SELECT * FROM codes WHERE phone=? AND exp>?', phone, now());
      if (!r || r.tries >= 5) fail(400, 'Код застарів. Попросіть новий');
      db.run('UPDATE codes SET tries=tries+1 WHERE phone=?', phone);
      if (!same(r.hash, createHmac('sha256', secret).update(phone + String(c.body.code ?? '').trim()).digest('hex'))) fail(400, 'Невірний код');
      db.run('DELETE FROM codes WHERE phone=?', phone);
      db.run('INSERT INTO guests (phone, created) VALUES (?,?) ON CONFLICT(phone) DO NOTHING', phone, now());
      start(c, 'guest', db.get('SELECT id FROM guests WHERE phone=?', phone).id);
      return { ok: true };
    },

    'GET /api/me'(c) {
      const g = needGuest(c);
      return {
        shop: shop(), phone: g.phone, marketing: !!g.marketing, vapid: vapid.publicKey, card: card(g),
        history: db.all('SELECT kind, t FROM visits WHERE guest=? ORDER BY id DESC LIMIT 60', g.id),
        promos: db.all('SELECT p.id, p.title, p.text, p.t FROM promo_to x JOIN promos p ON p.id=x.promo WHERE x.guest=? ORDER BY p.id DESC LIMIT 10', g.id),
      };
    },
    'GET /api/me/qr': c => qrFor(needGuest(c).id),
    'POST /api/me'(c) {
      const g = needGuest(c);
      db.run('UPDATE guests SET name=?, usual=?, marketing=? WHERE id=?', text(c.body.name, 40, "Ім'я"), text(c.body.usual, 40), c.body.marketing === true ? 1 : 0, g.id);
      return { ok: true };
    },
    'POST /api/me/delete'(c) { const g = needGuest(c); db.run('DELETE FROM guests WHERE id=?', g.id); db.run('DELETE FROM codes WHERE phone=?', g.phone); db.run('DELETE FROM hits WHERE k=?', 'sms:' + g.phone); end(c, 'guest'); return { ok: true }; },
    'POST /api/logout'(c) {
      const g = who(c, 'guest');
      if (g && typeof c.body.endpoint === 'string') db.run('DELETE FROM push WHERE endpoint=? AND guest=?', c.body.endpoint, g.id);
      end(c, 'guest'); return { ok: true };
    },
    'POST /api/push'(c) {
      const g = needGuest(c), s = c.body.sub;
      let u; try { u = new URL(s.endpoint); } catch { fail(400, 'Невірна підписка'); }
      if (u.protocol !== 'https:' || u.port || !PUSH_HOST.test(u.hostname) || typeof s.keys?.p256dh !== 'string' || typeof s.keys?.auth !== 'string') fail(400, 'Невірна підписка');
      db.run('INSERT INTO push VALUES (?,?,?) ON CONFLICT(endpoint) DO UPDATE SET guest=excluded.guest, sub=excluded.sub', u.href, g.id, JSON.stringify({ endpoint: u.href, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth } }));
      db.run('DELETE FROM push WHERE guest=? AND endpoint NOT IN (SELECT endpoint FROM push WHERE guest=? ORDER BY rowid DESC LIMIT 5)', g.id, g.id);
      return { ok: true };
    },

    /* персонал */
    async 'POST /api/staff/login'(c) {
      const login = text(c.body.login, 40).toLowerCase();
      limit('loginip:' + c.ip, 30, 15 * MIN); limit('login:' + login, 10, 15 * MIN);
      hit('loginip:' + c.ip); hit('login:' + login);
      const s = db.get('SELECT * FROM staff WHERE login=? AND active=1', login);
      const good = await checkPass(String(c.body.password ?? '').slice(0, 200), s?.pass ?? DUMMY);
      if (!s || !good) fail(400, 'Невірний логін або пароль');
      db.run('DELETE FROM hits WHERE k=?', 'login:' + login);
      start(c, 'staff', s.id);
      return { ok: true };
    },
    'POST /api/staff/logout'(c) { end(c, 'staff'); return { ok: true }; },
    'GET /api/staff/me'(c) { const s = needStaff(c); return { name: s.name, role: s.role, shop: shop(), url: origin }; },
    'POST /api/staff/scan'(c) { needStaff(c); return staffCard(qrRead(c.body.token)); },
    'POST /api/staff/find'(c) {
      needStaff(c);
      const q = text(c.body.q, 40), d = q.replace(/\D/g, '');
      if (q.length < 2) return [];
      const l = d.length >= 4 ? db.all("SELECT * FROM guests WHERE name<>'' AND substr(phone,-?)=? LIMIT 10", Math.min(d.length, 9), d.slice(-9))
        : db.all("SELECT * FROM guests WHERE name<>''").filter(g => g.name.toLowerCase().includes(q.toLowerCase())).slice(0, 10);
      return l.map(staffCard);
    },
    'POST /api/staff/guest'(c) {
      needStaff(c);
      const phone = normPhone(c.body.phone) ?? fail(400, 'Перевірте номер телефону'), name = text(c.body.name, 40, "Ім'я");
      const old = db.get('SELECT * FROM guests WHERE phone=?', phone);
      if (old?.name) return { ...staffCard(old), existed: true };
      if (old) db.run('UPDATE guests SET name=? WHERE id=?', name, old.id);
      else db.run('INSERT INTO guests (phone, name, created) VALUES (?,?,?)', phone, name, now());
      return staffCard(db.get('SELECT * FROM guests WHERE phone=?', phone));
    },
    'POST /api/staff/visit'(c) {
      const s = needStaff(c), kind = c.body.kind;
      if (kind !== 'visit' && kind !== 'gift') fail(400, 'Невідома дія');
      return db.tx(() => {
        const g = guestById(c.body.guest), sh = shop(), st = Math.min(g.stamps, sh.need);
        const last = db.get('SELECT max(t) t FROM visits WHERE guest=?', g.id).t;
        if (kind === 'gift' && st < sh.need) fail(409, 'Штампів ще не вистачає');
        if (kind === 'visit' && st >= sh.need) fail(409, 'Спершу видайте подарунок');
        if (last && now() - last < 10 * MIN && c.body.again !== true) fail(409, 'Візит щойно зараховано. Точно ще один?', { again: true });
        const id = Number(db.run('INSERT INTO visits (guest, staff, kind, before, t) VALUES (?,?,?,?,?)', g.id, s.id, kind, g.stamps, now()).lastInsertRowid);
        db.run('UPDATE guests SET stamps=? WHERE id=?', kind === 'gift' ? 0 : st + 1, g.id);
        return { visit: id, card: staffCard(guestById(g.id)) };
      });
    },
    'POST /api/staff/undo'(c) {
      const s = needStaff(c);
      return db.tx(() => {
        const v = db.get('SELECT * FROM visits WHERE id=?', Number.isInteger(c.body.visit) ? c.body.visit : -1);
        if (!v || (v.staff !== s.id && s.role !== 'owner') || now() - v.t > 10 * MIN || db.get('SELECT max(id) m FROM visits WHERE guest=?', v.guest).m !== v.id) fail(409, 'Цей запис уже не можна скасувати');
        db.run('DELETE FROM visits WHERE id=?', v.id);
        db.run('UPDATE guests SET stamps=? WHERE id=?', v.before, v.guest);
        return staffCard(guestById(v.guest));
      });
    },

    /* власник */
    'GET /api/owner'(c) {
      needOwner(c);
      const one = (sql, ...a) => db.get(sql, ...a).n, wk = now() - 7 * DAY, aud = {};
      for (const k in AUD) aud[k] = audience(k).length;
      return {
        shop: shop(), aud, sms: !!sendSms,
        guests: one("SELECT count(*) n FROM guests WHERE name<>''"), week: one('SELECT count(*) n FROM visits WHERE t>?', wk), gifts: one("SELECT count(*) n FROM visits WHERE kind='gift'"),
        promos: db.all('SELECT p.*, (SELECT count(*) FROM promo_to WHERE promo=p.id) n FROM promos p ORDER BY id DESC LIMIT 10'),
        staff: db.all('SELECT s.id, s.login, s.name, s.role, s.active, (SELECT count(*) FROM visits WHERE staff=s.id AND t>?) n FROM staff s ORDER BY s.active DESC, s.id', wk),
      };
    },
    'POST /api/owner/guests'(c) {
      needOwner(c);
      const q = text(c.body.q, 40).toLowerCase(), d = q.replace(/\D/g, '');
      const l = db.all("SELECT g.*, (SELECT max(t) FROM visits WHERE guest=g.id) last FROM guests g WHERE name<>'' ORDER BY last DESC NULLS LAST").filter(g => !q || g.name.toLowerCase().includes(q) || (d.length > 2 && g.phone.includes(d)));
      return { total: l.length, list: l.slice(0, 50).map(g => ({ ...staffCard(g), phone: g.phone })) };
    },
    'POST /api/owner/guest/delete'(c) { needOwner(c); db.run('DELETE FROM guests WHERE id=?', guestById(c.body.guest).id); return { ok: true }; },
    'POST /api/owner/promo'(c) {
      needOwner(c);
      const title = text(c.body.title, 60, 'Заголовок'), body = text(c.body.text, 240, 'Повідомлення'), to = audience(c.body.audience);
      if (!to.length) fail(400, 'Таких гостей зараз немає');
      const id = db.tx(() => {
        const p = Number(db.run('INSERT INTO promos (title, text, t) VALUES (?,?,?)', title, body, now()).lastInsertRowid);
        for (const g of to) db.run('INSERT INTO promo_to VALUES (?,?)', p, g.id);
        return p;
      });
      // У застосунку акцію бачать усі адресати, сповіщення отримують лише ті, хто дав згоду.
      notify(to.filter(g => g.marketing).map(g => g.id), { title, body, tag: 'promo' + id }).catch(e => log.error('push:', e.message));
      return { n: to.length, push: to.filter(g => g.marketing && db.get('SELECT 1 x FROM push WHERE guest=? LIMIT 1', g.id)).length };
    },
    'POST /api/owner/promo/delete'(c) { needOwner(c); db.run('DELETE FROM promos WHERE id=?', int(c.body.id, 1, 1e12, 'Акція')); return { ok: true }; },
    'POST /api/owner/shop'(c) {
      needOwner(c); const b = c.body;
      const s = { name: text(b.name, 40, 'Назва'), reward: text(b.reward, 40, 'Подарунок'), need: int(b.need, 2, 15, 'Штампів'), silverAt: int(b.silverAt, 1, 999, 'Срібло'), silverPct: int(b.silverPct, 0, 90, 'Знижка срібла'), goldAt: int(b.goldAt, 2, 999, 'Золото'), goldPct: int(b.goldPct, 0, 90, 'Знижка золота'), contact: text(b.contact, 100) };
      if (s.goldAt <= s.silverAt) fail(400, 'Золото має починатися пізніше за срібло');
      db.setMeta('shop', JSON.stringify(s)); return s;
    },
    async 'POST /api/owner/staff'(c) {
      needOwner(c);
      const login = text(c.body.login, 40, 'Логін').toLowerCase(), name = text(c.body.name, 40, "Ім'я"), p = String(c.body.password ?? '');
      if (p.length < 8 || p.length > 200) fail(400, 'Пароль: щонайменше 8 символів');
      const h = await hashPass(p);
      const old = db.get('SELECT * FROM staff WHERE login=?', login);
      if (old?.role === 'owner') fail(409, 'Такий логін уже зайнятий');
      if (old) { db.run('UPDATE staff SET name=?, pass=?, active=1 WHERE id=?', name, h, old.id); db.run('DELETE FROM sessions WHERE staff=?', old.id); }
      else db.run("INSERT INTO staff (login, name, pass, role) VALUES (?,?,?,'barista')", login, name, h);
      return { ok: true };
    },
    'POST /api/owner/staff/off'(c) {
      needOwner(c); const id = int(c.body.id, 1, 1e12, 'Працівник');
      if (!db.run("UPDATE staff SET active=0 WHERE id=? AND role='barista'", id).changes) fail(404, 'Не знайдено');
      db.run('DELETE FROM sessions WHERE staff=?', id); return { ok: true };
    },
  };

  /* ---------- HTTP ---------- */
  async function readJson(req) {
    let n = 0; const parts = [];
    for await (const p of req) { n += p.length; if (n > 16_384) fail(413, 'Завеликий запит'); parts.push(p); }
    let j; try { j = JSON.parse(Buffer.concat(parts).toString() || '{}'); } catch { fail(400, 'Невірний запит'); }
    return j && typeof j === 'object' && !Array.isArray(j) ? j : fail(400, 'Невірний запит');
  }
  const server = http.createServer(async (req, res) => {
    const path = req.url.split('?')[0];
    res.setHeader('x-content-type-options', 'nosniff');
    res.setHeader('referrer-policy', 'no-referrer');
    res.setHeader('x-frame-options', 'DENY');
    res.setHeader('permissions-policy', 'camera=(self), microphone=(), geolocation=()');
    res.setHeader('content-security-policy', "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self'; connect-src 'self'; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
    if (secure) res.setHeader('strict-transport-security', 'max-age=31536000');
    const send = (s, o) => { res.writeHead(s, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(JSON.stringify(o)); };
    try {
      if (path === '/healthz') return send(200, { ok: true });
      if (req.method === 'GET' && Object.hasOwn(files, path)) {
        const f = files[path];
        res.writeHead(200, { 'content-type': f.type, 'cache-control': /fonts|vendor|icon/.test(path) ? 'public, max-age=604800' : 'no-cache' });
        return res.end(f.body);
      }
      const key = req.method + ' ' + path;
      if (!Object.hasOwn(R, key)) return send(404, { error: 'Не знайдено' });
      const xff = trustProxy ? String(req.headers['x-forwarded-for'] ?? '').split(',').pop().trim() : '';
      const c = { req, res, ip: xff || req.socket.remoteAddress, body: {} };
      if (req.method === 'POST') {
        // Захист від запитів з чужих сайтів (CSRF).
        if (req.headers.origin !== origin || !/^application\/json\b/.test(req.headers['content-type'] ?? '')) fail(403, 'Запит відхилено');
        c.body = await readJson(req);
      }
      send(200, await R[key](c));
    } catch (e) {
      if (!(e instanceof Fail)) log.error(e);
      if (!res.headersSent) send(e instanceof Fail ? e.status : 500, { error: e instanceof Fail ? e.message : 'Щось пішло не так. Спробуйте ще раз', ...e.extra });
    }
  });
  server.requestTimeout = 20_000;

  /* ---------- щогодинні справи ---------- */
  async function tick() {
    const t = now();
    db.run('DELETE FROM sessions WHERE exp<?', t); db.run('DELETE FROM codes WHERE exp<?', t); db.run('DELETE FROM hits WHERE t<?', t - DAY);
    db.run("DELETE FROM guests WHERE name='' AND created<?", t - 7 * DAY);
    const h = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: tz }).format(t));
    if (h < 10 || h >= 19) return 0;
    // «Залишився 1 штамп»: раз на візит, якщо гостя не було тиждень.
    const s = shop(); let n = 0;
    for (const g of db.all('SELECT * FROM guests WHERE marketing=1 AND stamps>=?', s.need - 1)) {
      const v = db.get('SELECT id, t FROM visits WHERE guest=? ORDER BY id DESC LIMIT 1', g.id);
      if (!v || t - v.t < 7 * DAY || g.reminded === v.id) continue;
      db.run('UPDATE guests SET reminded=? WHERE id=?', v.id, g.id);
      n += await notify([g.id], g.stamps >= s.need ? { title: 'Подарунок чекає', body: `${s.reward} у «${s.name}». Просто покажіть QR-код.`, tag: 'stamp' } : { title: 'Залишився 1 штамп', body: `Ще одна чашка у «${s.name}», і подарунок ваш: ${s.reward.toLowerCase()}.`, tag: 'stamp' });
    }
    return n;
  }
  return { server, tick, notify };
}
