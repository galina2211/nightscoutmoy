import test from 'node:test';
import assert from 'node:assert/strict';
import { openDb } from '../db.js';
import { createApp, hashPass, normPhone } from '../app.js';

const B = 'https://kava.test', DAY = 864e5;
async function setup(o = {}) {
  const x = { t: Date.UTC(2027, 0, 11, 10), sms: [], pushed: [], db: openDb(':memory:') };
  x.db.run("INSERT INTO staff (login,name,pass,role) VALUES ('owner','О',?,'owner'),('bar','Б',?,'barista')", await hashPass('owner-pass'), await hashPass('bar-pass1'));
  const app = createApp({ db: x.db, baseUrl: B, now: () => x.t, sendSms: async (p, m) => x.sms.push([p, m]), log: { error() {} },
    push: { sendNotification: async (s, b) => { if (s.endpoint.endsWith('gone')) throw Object.assign(new Error(), { statusCode: 410 }); x.pushed.push(JSON.parse(b)); } }, ...o });
  await new Promise(r => app.server.listen(0, r)); test.after(() => app.server.close());
  const url = 'http://localhost:' + app.server.address().port; x.tick = app.tick; x.url = url;
  x.client = () => { let ck = ''; return async (p, b, h = {}) => {
    const r = await fetch(url + '/api/' + p, { method: b ? 'POST' : 'GET', body: b && JSON.stringify(b), headers: { cookie: ck, ...(b && { origin: B, 'content-type': 'application/json' }), ...h } });
    const c = r.headers.get('set-cookie'); if (c) { x.cookie = c; ck = c.split(';')[0]; } return { s: r.status, ...(await r.json().then(j => Array.isArray(j) ? { list: j } : j)) }; }; };
  x.guest = async (phone, name = 'Оленка', marketing = false) => { const g = x.client(); await g('auth/code', { phone }); const r = await g('auth/verify', { phone, code: x.sms.at(-1)[1].slice(0, 6) }); assert.equal(r.s, 200); await g('me', { name, usual: 'лате', marketing }); return g; };
  x.staff = async (l = 'bar', p = 'bar-pass1') => { const s = x.client(); assert.equal((await s('staff/login', { login: l, password: p })).s, 200); return s; };
  return x;
}
const SUB = e => ({ sub: { endpoint: 'https://fcm.googleapis.com/fcm/send/' + e, keys: { p256dh: 'a', auth: 'b' } } });

test('номери телефонів', () => { for (const p of ['067 123 45 67', '+38 (067) 123-45-67', '00380671234567']) assert.equal(normPhone(p), '+380671234567'); for (const p of ['', '123', '+48123456789', null]) assert.equal(normPhone(p), null); });

test('повне коло: код, QR, штампи, подарунок, скасування', async () => {
  const x = await setup(), g = await x.guest('0671234567'), b = await x.staff();
  let c = (await b('staff/scan', { token: (await g('me/qr')).token }));
  assert.equal(c.name, 'Оленка'); assert.equal(c.tail, '4567'); assert.equal(c.phone, undefined);
  let r;
  for (let i = 1; i <= 5; i++) { r = await b('staff/visit', { guest: c.id, kind: 'visit' }); assert.equal(r.card.stamps, i); x.t += DAY; }
  assert.equal((await b('staff/visit', { guest: c.id, kind: 'visit' })).s, 409);
  r = await b('staff/visit', { guest: c.id, kind: 'gift' }); assert.deepEqual([r.card.stamps, r.card.visits, r.card.gifts], [0, 6, 1]);
  assert.equal((await b('staff/visit', { guest: c.id, kind: 'gift' })).s, 409);
  r = await b('staff/undo', { visit: r.visit }); assert.deepEqual([r.stamps, r.visits, r.gifts], [5, 5, 0]);
  assert.equal((await g('me')).card.stamps, 5);
});

test('подвійний штамп вимагає підтвердження, старий запис не скасувати', async () => {
  const x = await setup(); await x.guest('0671234567'); const b = await x.staff(), id = 1;
  const v = await b('staff/visit', { guest: id, kind: 'visit' });
  const d = await b('staff/visit', { guest: id, kind: 'visit' }); assert.equal(d.s, 409); assert.equal(d.again, true);
  assert.equal((await b('staff/visit', { guest: id, kind: 'visit', again: true })).s, 200);
  assert.equal((await b('staff/undo', { visit: v.visit })).s, 409);
  const both = await Promise.all([1, 2].map(() => { return b('staff/visit', { guest: id, kind: 'visit' }); })); assert.ok(both.every(r => r.s === 409));
});

test('QR: застарілий і підроблений відхиляються', async () => {
  const x = await setup(), g = await x.guest('0671234567'), b = await x.staff(), { token } = await g('me/qr');
  assert.equal((await b('staff/scan', { token: token.replace(/^KAVA\.1/, 'KAVA.2') })).s, 400);
  x.t += 90_000; assert.match((await b('staff/scan', { token })).error, /застарів/);
});

test('SMS-код: обмеження спроб і частоти, один раз, діє 5 хвилин', async () => {
  const x = await setup(), c = x.client(), phone = '0671234567';
  await c('auth/code', { phone }); assert.equal((await c('auth/code', { phone })).s, 429);
  const code = x.sms[0][1].slice(0, 6), bad = code === '000000' ? '111111' : '000000';
  for (let i = 0; i < 5; i++) assert.equal((await c('auth/verify', { phone, code: bad })).s, 400);
  assert.equal((await c('auth/verify', { phone, code })).s, 400);
  x.t += 61_000; await c('auth/code', { phone }); const c2 = x.sms.at(-1)[1].slice(0, 6);
  x.t += 6 * 60_000; assert.equal((await c('auth/verify', { phone, code: c2 })).s, 400);
  await c('auth/code', { phone }); const c3 = x.sms.at(-1)[1].slice(0, 6);
  assert.equal((await c('auth/verify', { phone, code: c3 })).s, 200); assert.equal((await c('auth/verify', { phone, code: c3 })).s, 400);
  assert.match(x.cookie, /HttpOnly; SameSite=Lax/); assert.match(x.cookie, /Secure/);
});

test('ліміт SMS на добу для всіх', async () => { const x = await setup({ smsPerDay: 2 }), c = x.client(); const s = []; for (const n of [1, 2, 3]) s.push((await c('auth/code', { phone: '067123456' + n })).s); assert.deepEqual(s, [200, 200, 429]); });

test('права доступу', async () => {
  const x = await setup(), g = await x.guest('0671234567'), b = await x.staff(), a = x.client();
  for (const p of ['me', 'me/qr', 'staff/me', 'owner']) assert.equal((await a(p)).s, 401, p);
  assert.equal((await b('owner')).s, 403); assert.equal((await b('owner/guests', { q: '' })).s, 403); assert.equal((await b('owner/guest/delete', { guest: 1 })).s, 403);
  assert.equal((await g('staff/visit', { guest: 1, kind: 'visit' })).s, 401); assert.equal((await b('me')).s, 401);
  assert.equal((await b('staff/visit', { guest: 1, kind: 'visit' }, { origin: 'https://evil.test' })).s, 403);
  assert.equal((await fetch(x.url + '/../app.js')).status, 404); assert.equal((await fetch(x.url + '/constructor')).status, 404);
});

test('підбір пароля блокується, закритий доступ діє одразу', async () => {
  const x = await setup(), b = await x.staff(), o = await x.staff('owner', 'owner-pass');
  assert.equal((await o('owner/staff/off', { id: 2 })).s, 200); assert.equal((await b('staff/me')).s, 401);
  const c = x.client(); for (let i = 0; i < 10; i++) await c('staff/login', { login: 'owner', password: 'x' });
  assert.equal((await c('staff/login', { login: 'owner', password: 'owner-pass' })).s, 429);
});

test('акція: видно всім, сповіщення лише за згодою, мертві підписки прибираються', async () => {
  const x = await setup(), a = await x.guest('0671234567', 'А', true), n = await x.guest('0671234568', 'Н', false), o = await x.staff('owner', 'owner-pass');
  await a('push', SUB('ok')); await a('push', SUB('gone')); await n('push', SUB('no'));
  assert.equal((await a('push', { sub: { endpoint: 'https://169.254.169.254/x', keys: { p256dh: 'a', auth: 'b' } } })).s, 400);
  assert.equal((await a('push', { sub: { endpoint: 'https://evil.com/?fcm.googleapis.com', keys: { p256dh: 'a', auth: 'b' } } })).s, 400);
  const r = await o('owner/promo', { title: 'Т', text: 'П', audience: 'all' }); assert.deepEqual([r.n, r.push], [2, 1]);
  await new Promise(r => setTimeout(r, 50));
  assert.equal(x.pushed.length, 1); assert.equal(x.db.get('SELECT count(*) n FROM push').n, 2);
  assert.equal((await n('me')).promos.length, 1);
});

test('нагадування про один штамп: раз, за тиждень, лише вдень', async () => {
  const x = await setup(), g = await x.guest('0671234567', 'А', true), b = await x.staff(); await g('push', SUB('ok'));
  for (let i = 0; i < 4; i++) { await b('staff/visit', { guest: 1, kind: 'visit' }); x.t += DAY; }
  assert.equal(await x.tick(), 0); x.t += 7 * DAY + 12 * 36e5; assert.equal(await x.tick(), 0, 'ніч'); x.t += 12 * 36e5;
  assert.equal(await x.tick(), 1); assert.equal(await x.tick(), 0); assert.equal(x.pushed[0].title, 'Залишився 1 штамп');
});

test('видалення картки прибирає все', async () => {
  const x = await setup(), g = await x.guest('0671234567', 'А', true), b = await x.staff(); await g('push', SUB('ok')); await b('staff/visit', { guest: 1, kind: 'visit' });
  assert.equal((await g('me/delete', {})).s, 200); assert.equal((await g('me')).s, 401);
  for (const t of ['guests', 'visits', 'push', 'codes']) assert.equal(x.db.get(`SELECT count(*) n FROM ${t}`).n, 0, t);
});

test('картка від баристи відкривається гостю після входу', async () => {
  const x = await setup(), b = await x.staff(); const c = await b('staff/guest', { name: 'Іван', phone: '0509998877' }); await b('staff/visit', { guest: c.id, kind: 'visit' });
  assert.equal((await b('staff/guest', { name: 'Інший', phone: '0509998877' })).name, 'Іван');
  assert.equal((await b('staff/find', { q: '8877' })).list.length, 1); assert.equal((await b('staff/find', { q: 'іва' })).list.length, 1);
  const g = x.client(); await g('auth/code', { phone: '0509998877' }); await g('auth/verify', { phone: '0509998877', code: x.sms.at(-1)[1].slice(0, 6) }); assert.equal((await g('me')).card.stamps, 1);
});
