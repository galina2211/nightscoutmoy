import { $, esc, pl, ago, visits, CUP, GIFT, QRI, CLK, USR, level, left, stamps, qrSvg, api, toast, run } from './common.js';
let me = null, shop = null, tab = 'card', phone = '', qrTimer, sw = null, endpoint = null, shown = '';
const body = $('body');
const ios = /iPhone|iPad/.test(navigator.userAgent), standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const canPush = 'serviceWorker' in navigator && 'PushManager' in window;
const hero = p => `<div class="hero"><h1>${esc(shop.name)}</h1><p>${p}</p>${stamps(0, shop.need)}</div>`;
const legal = '<small>Продовжуючи, ви погоджуєтеся з <a href="/privacy">обробкою даних</a>.</small>';

function login() {
  $('nav').hidden = true; clearTimeout(qrTimer);
  body.innerHTML = hero(`Збирайте штампи в телефоні. Подарунок: ${esc(shop.reward).toLowerCase()}.`) + `<form class="pad" id="fphone"><h2>Відкрити картку</h2><label>Номер телефону<input id="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="067 123 45 67" required value="${esc(phone)}"></label><button class="btn">Отримати код</button>${legal}</form>`;
  $('fphone').onsubmit = e => { e.preventDefault(); phone = $('phone').value; run(async () => { await api('auth/code', { phone }); code(); }, e.submitter); };
}
function code() {
  body.innerHTML = hero('Код надіслано в SMS') + `<form class="pad" id="fcode"><h2>Введіть код</h2><p class="soft">Надіслали на ${esc(phone)}</p><input id="code" aria-label="Код із SMS" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="\\d{6}" required><button class="btn">Увійти</button><div class="split"><button type="button" class="text" id="again">Надіслати ще раз</button><button type="button" class="text" id="other">Інший номер</button></div></form>`;
  $('code').focus();
  $('fcode').onsubmit = e => { e.preventDefault(); run(async () => { await api('auth/verify', { phone, code: $('code').value }); await load(); }, e.submitter); };
  $('code').oninput = () => { if (/^\d{6}$/.test($('code').value)) $('fcode').requestSubmit(); };
  $('other').onclick = login;
  $('again').onclick = e => run(async () => { await api('auth/code', { phone }); toast('Надіслали новий код'); }, e.target);
}
const fields = () => `<label>Як вас звати<input id="name" maxlength="40" autocomplete="given-name" required value="${esc(me.card.name)}"></label><label>Що зазвичай берете<input id="usual" maxlength="40" placeholder="Капучино" value="${esc(me.card.usual)}"></label><label class="check"><input type="checkbox" id="mk" ${me.marketing ? 'checked' : ''}>Хочу отримувати сповіщення про акції та штампи</label>`;
async function save(e) {
  e.preventDefault();
  await run(async () => {
    const marketing = $('mk').checked;
    // Дозвіл питаємо одразу на дотик: інакше Safari його не покаже.
    const perm = marketing && canPush ? Notification.requestPermission() : null;
    await api('me', { name: $('name').value, usual: $('usual').value, marketing });
    if (await perm === 'granted') await subscribe();
    toast('Збережено'); tab = 'card'; await load();
  }, e.submitter);
}
function welcome() {
  body.innerHTML = hero('Лишився один крок') + `<form class="pad" id="fme"><h2>Познайомимось</h2>${fields()}<button class="btn">Готово</button></form>`;
  $('fme').onsubmit = save;
}
async function subscribe() {
  try {
    sw ??= await navigator.serviceWorker.ready;
    const key = Uint8Array.from(atob(me.vapid.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    const s = await sw.pushManager.getSubscription() ?? await sw.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
    endpoint = s.endpoint; await api('push', { sub: s.toJSON() });
  } catch (e) { console.error(e); toast('Не вдалося ввімкнути сповіщення на цьому телефоні'); }
}
function pushBox() {
  if (ios && !standalone) return '<div class="box"><h3>Додайте картку на екран</h3><p>У Safari натисніть «Поділитися», потім «На початковий екран» і увійдіть у картку звідти. Тоді зможемо сповіщати про штампи й акції.</p></div>';
  if (canPush && Notification.permission === 'default') return '<div class="box"><h3>Нагадати про подарунок?</h3><p>Сповістимо, коли лишиться один штамп або з\'явиться акція.</p><button class="btn alt" id="pon">Увімкнути сповіщення</button></div>';
  return '';
}
function draw() {
  const c = me.card, need = shop.need;
  $('nav').hidden = false;
  $('nav').innerHTML = [['card', 'Картка', CUP], ['qr', 'QR-код', QRI], ['hist', 'Історія', CLK], ['me', 'Профіль', USR]].map(([k, t, i]) => `<button data-tab="${k}" aria-pressed="${tab === k}">${i}${t}</button>`).join('');
  if (tab === 'card') {
    body.innerHTML = `<div class="hero"><p>${esc(shop.name)}</p><h1>${esc(c.name)}, ${c.stamps >= need ? 'ваш подарунок готовий' : 'вітаємо!'}</h1>${stamps(c.stamps, need)}<p><b>${left(c, need)}</b><br>${esc(shop.reward)}</p><button class="btn sun" data-tab="qr">Показати QR баристі</button></div>
    <div class="pad"><div class="split"><h3>${visits(c.visits)}</h3>${level(c)}</div>${c.next ? `<div class="bar"><b style="width:${Math.min(100, c.visits / c.next * 100)}%"></b></div><small>Ще ${visits(c.next - c.visits)} до ${esc(c.nextName)}</small>` : '<small>У вас найвищий рівень</small>'}
    ${pushBox()}<h3>Новини</h3>${me.promos.map(p => `<div class="box"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><small>${ago(p.t)}</small></div>`).join('') || '<p class="soft">Акції кав\'ярні з\'являться тут.</p>'}</div>`;
    if ($('pon')) $('pon').onclick = e => run(async () => {
      if (await Notification.requestPermission() !== 'granted') { toast('Сповіщення вимкнено в налаштуваннях телефона'); return draw(); }
      await api('me', { name: c.name, usual: c.usual, marketing: true }); await subscribe(); await load(); toast('Сповіщення ввімкнено');
    }, e.target);
  }
  if (tab === 'qr') { body.innerHTML = `<div class="pad" style="text-align:center;gap:18px"><h1>Покажіть код баристі</h1><div class="qr" id="qr"></div><p class="soft">Код оновлюється сам. Знімок екрана не спрацює.</p><h3>${left(c, need)}</h3></div>`; qr(); }
  if (tab === 'hist') body.innerHTML = `<div class="pad"><h1>Історія</h1><div>${me.history.map(h => `<div class="row"><span class="av ${h.kind === 'gift' ? 'g' : ''}">${h.kind === 'gift' ? GIFT : CUP}</span><div class="grow">${h.kind === 'gift' ? 'Подарунок отримано' : 'Візит зараховано'}<small>${new Date(h.t).toLocaleString('uk', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}</small></div></div>`).join('') || '<p class="soft">Візитів ще не було.</p>'}</div></div>`;
  if (tab === 'me') {
    body.innerHTML = `<div class="pad"><h1>Профіль</h1><p class="soft">${esc(me.phone)}</p><form class="pad" id="fme">${fields()}<button class="btn">Зберегти</button></form><hr><a href="/privacy">Як ми обробляємо дані</a><button class="text" id="out">Вийти</button><button class="text" id="del">Видалити картку й дані</button></div>`;
    $('fme').onsubmit = save;
    $('out').onclick = e => run(async () => { await api('logout', { endpoint }); me = null; login(); }, e.target);
    $('del').onclick = e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Точно видалити? Штампи зникнуть назавжди'; return; } run(async () => { await api('me/delete', {}); me = null; login(); toast('Картку й дані видалено'); }, e.target); };
  }
}
async function qr() {
  clearTimeout(qrTimer);
  if (tab !== 'qr' || !me || document.hidden) return;
  let wait = 3000;
  try { const q = await api('me/qr'); if ($('qr')) $('qr').innerHTML = qrSvg(q.token); wait = q.left + 200; }
  catch (e) { if (e.status === 401) { me = null; return login(); } if ($('qr')) $('qr').innerHTML = `<p style="color:#2b1013">${esc(e.message)}</p>`; }
  clearTimeout(qrTimer); qrTimer = setTimeout(qr, wait);
}
async function load(quiet) {
  let d;
  try { d = await api('me'); } catch (e) { if (e.status === 401) { if (me || !quiet) { me = null; login(); } return; } if (!quiet) throw e; return; }
  const was = me, key = JSON.stringify(d);
  me = d; shop = d.shop;
  if (!d.card.name) { if (!quiet) welcome(); return; }
  const grew = quiet && was && d.card.visits > was.card.visits;
  if (grew) { toast(d.history[0]?.kind === 'gift' ? 'Подарунок отримано. Смачного!' : 'Штамп зараховано'); if (tab === 'qr') tab = 'card'; }
  // Не перемальовуємо профіль під час набору й QR без потреби.
  if (!quiet || (key !== shown && tab !== 'me' && (tab !== 'qr' || grew))) draw();
  shown = key;
}
$('app').addEventListener('click', e => { const t = e.target.closest('[data-tab]')?.dataset.tab; if (t) { tab = t; draw(); body.scrollTop = 0; } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && me) { load(true); qr(); } });
setInterval(() => { if (!document.hidden && me?.card.name) load(true); }, 4000);
async function boot() {
  try { shop = await api('shop'); document.title = shop.name; await load(); }
  catch (e) { body.innerHTML = `<div class="hero"><h1>Немає зв'язку</h1><p>${esc(e.message)}</p><button class="btn sun" id="retry">Спробувати ще</button></div>`; $('retry').onclick = boot; return; }
  if ('serviceWorker' in navigator) try { sw = await navigator.serviceWorker.register('/sw.js'); if (canPush) endpoint = (await sw.pushManager.getSubscription())?.endpoint; } catch (e) { console.error(e); }
}
boot();
