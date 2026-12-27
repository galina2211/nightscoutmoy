import { $, esc, pl, ago, visits, guests, av, level, left, stamps, qrSvg, api, toast, run } from './common.js';
let me = null, shop = null, tab = 'cash', cur = null, done = null, again = false, stream = null, own = null;

function show(t) {
  if (t !== 'cash') stop();
  tab = t;
  for (const i of ['login', 'cash', 'own']) $(i).hidden = i !== t;
  $('nav').hidden = me?.role !== 'owner';
  for (const b of $('nav').children) b.setAttribute('aria-pressed', b.dataset.tab === t);
  if (t === 'own') run(owner);
}
async function boot() {
  try { me = await api('staff/me'); shop = me.shop; $('whoami').textContent = me.name; show('cash'); }
  catch (e) { me = null; show('login'); if (e.status !== 401) toast(e.message); }
}
// Сесія скінчилася: повертаємо на вхід.
const call = async (p, b) => { try { return await api(p, b); } catch (e) { if (e.status === 401) { me = null; show('login'); } throw e; } };
$('login').onsubmit = e => { e.preventDefault(); run(async () => { await api('staff/login', { login: $('llogin').value, password: $('lpass').value }); e.target.reset(); await boot(); }, e.submitter); };
$('out').onclick = () => run(async () => { await api('staff/logout', {}); me = cur = null; ticket(); show('login'); });
$('nav').onclick = e => { const t = e.target.closest('button')?.dataset.tab; if (t) show(t); };

/* каса */
function open(g) { cur = g; done = null; again = false; ticket(); $('ticket').scrollIntoView({ block: 'nearest' }); }
function ticket() {
  const t = $('ticket'), g = cur;
  t.hidden = !g; $('finder').hidden = !!g;
  if (!g) { t.innerHTML = ''; return; }
  const need = shop.need;
  t.innerHTML = done ? `<div class="tick"><h2>${done === 'gift' ? 'Подарунок видано' : 'Візит зараховано'}</h2><p>${esc(g.name)}, ${visits(g.visits)}. ${left(g, need)}</p>${stamps(g.stamps, need)}<button class="btn" data-act="close">Готово</button></div>`
    : `<div class="tick"><div class="split">${av(g.name)}<div style="flex:1"><h2>${esc(g.name)}</h2><small>…${esc(g.tail)}, ${visits(g.visits)}${g.last ? ', останній ' + ago(g.last) : ''}</small></div><button class="x" data-act="close" aria-label="Закрити">×</button></div>
    ${g.usual ? `<p>Як завжди: <b>${esc(g.usual)}</b>?</p>` : ''}${g.pct ? `<p>${level(g)} Зробіть знижку ${g.pct}%</p>` : ''}${stamps(g.stamps, need)}<p>${left(g, need)}</p>${again ? '<p class="warn">Візит щойно зараховано. Точно ще один?</p>' : ''}
    ${g.stamps >= need ? `<button class="btn sun" data-act="gift">Видати: ${esc(shop.reward)}</button>` : `<button class="btn" data-act="visit">${again ? 'Так, зарахувати ще один' : 'Зарахувати візит'}</button>`}</div>`;
}
$('ticket').onclick = e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  if (b.dataset.act === 'close') { cur = null; $('search').value = ''; $('found').innerHTML = ''; return ticket(); }
  run(async () => {
    const kind = b.dataset.act, id = cur.id;
    try {
      const r = await call('staff/visit', { guest: id, kind, again });
      cur = r.card; done = kind; again = false; ticket();
      toast(kind === 'gift' ? 'Подарунок видано' : 'Штамп поставлено', () => run(async () => { const g = await call('staff/undo', { visit: r.visit }); if (cur?.id === g.id) open(g); toast('Скасовано'); }));
    } catch (x) { if (!x.again) throw x; again = true; ticket(); }
  }, b);
};
let ft, fseq = 0;
$('search').oninput = () => { clearTimeout(ft); ft = setTimeout(async () => {
  const q = $('search').value.trim(), n = ++fseq;
  if (q.length < 2) { $('found').innerHTML = ''; return; }
  try {
    const l = await call('staff/find', { q }); if (n !== fseq) return;
    $('found').innerHTML = l.map((g, i) => `<button class="row" data-i="${i}">${av(g.name)}<span class="grow">${esc(g.name)}<small>…${esc(g.tail)}, ${left(g, shop.need)}</small></span></button>`).join('') || '<p class="soft">Нікого не знайдено.</p>';
    $('found').onclick = e => { const b = e.target.closest('[data-i]'); if (b) open(l[b.dataset.i]); };
  } catch (e) { toast(e.message); }
}, 250); };
$('fnew').onsubmit = e => { e.preventDefault(); run(async () => { const g = await call('staff/guest', { name: $('nname').value, phone: $('nphone').value }); e.target.reset(); open(g); toast(g.existed ? 'У гостя вже є картка' : 'Картку видано'); }, e.submitter); };

const cv = document.createElement('canvas');
function decode(v) {
  const k = Math.min(1, 720 / Math.max(v.videoWidth, v.videoHeight));
  cv.width = v.videoWidth * k; cv.height = v.videoHeight * k;
  const c = cv.getContext('2d', { willReadFrequently: true }); c.drawImage(v, 0, 0, cv.width, cv.height);
  const d = c.getImageData(0, 0, cv.width, cv.height); return jsQR(d.data, d.width, d.height)?.data;
}
function stop() { stream?.getTracks().forEach(t => t.stop()); stream = null; $('vid').hidden = true; $('vid').srcObject = null; $('cam').textContent = 'Сканувати'; }
$('cam').onclick = async () => {
  if (stream) return stop();
  let s;
  try { s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 } } }); }
  catch { $('vhint').textContent = 'Дозвольте камеру в налаштуваннях браузера або знайдіть гостя нижче'; return; }
  if (stream || tab !== 'cash') return s.getTracks().forEach(t => t.stop());
  stream = s; const v = $('vid'); v.srcObject = s; v.hidden = false; $('cam').textContent = 'Зупинити'; await v.play().catch(() => {});
  let bad = '';
  while (stream === s) {
    const t = v.videoWidth ? decode(v) : null;
    if (t && t !== bad) try { const g = await call('staff/scan', { token: t }); if (stream === s) { stop(); navigator.vibrate?.(60); open(g); } return; } catch (e) { bad = t; toast(e.message); }
    await new Promise(r => setTimeout(r, 120));
  }
};
document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

/* керування */
const TPL = [['Щасливі години', 'Щасливі години', 'З 15:00 до 17:00 купіть одну каву, другу отримайте в подарунок.', 'all'], ['Новинка', 'Новинка в меню', 'Скуштуйте першими: чекаємо на вас сьогодні.', 'all'], ['Сумуємо', 'Давно не бачилися', 'Завітайте цього тижня: круасан до кави за наш рахунок.', 'sleep'], ['Майже подарунок', 'Залишився один штамп', 'Ще одна чашка, і наступна за наш рахунок.', 'almost']];
$('tpl').innerHTML = TPL.map((t, i) => `<button type="button" data-t="${i}">${t[0]}</button>`).join('');
$('tpl').onclick = e => { const t = TPL[e.target.dataset.t]; if (t) { $('ptitle').value = t[1]; $('ptext').value = t[2]; $('paud').value = t[3]; count(); } };
const count = () => { const n = own.aud[$('paud').value]; $('psend').textContent = n ? 'Надіслати: ' + guests(n) : 'Таких гостей зараз немає'; $('psend').disabled = !n; };
$('paud').onchange = count;
async function owner() {
  own = await call('owner'); shop = own.shop;
  $('oname').textContent = $('pname').textContent = shop.name; $('nosms').hidden = own.sms;
  $('figs').innerHTML = [[own.guests, 'гостей із карткою'], [own.week, 'візитів за 7 днів'], [own.gifts, 'подарунків видано'], [own.aud.sleep, 'не були тиждень']].map(([n, t]) => `<div><span class="num">${n}</span><small>${t}</small></div>`).join('');
  $('sent').innerHTML = own.promos.length ? '<h3>Надіслані</h3>' + own.promos.map(p => `<div class="row"><div class="grow">${esc(p.title)}<small>${ago(p.t)}, ${guests(p.n)}</small></div><button class="text" data-del="promo" data-id="${p.id}">Видалити</button></div>`).join('') : '';
  $('slist').innerHTML = own.staff.map(s => `<div class="row">${av(s.name)}<div class="grow">${esc(s.name)}<small>${esc(s.login)}, ${s.role === 'owner' ? 'власник' : s.active ? 'бариста' : 'доступ закрито'}, за тиждень ${visits(s.n)}</small></div>${s.role === 'barista' && s.active ? `<button class="text" data-del="staff" data-id="${s.id}">Закрити доступ</button>` : ''}</div>`).join('');
  for (const k of ['name', 'reward', 'need', 'silverAt', 'silverPct', 'goldAt', 'goldPct', 'contact']) if (!$('fshop').dataset.dirty) $('s_' + k).value = shop[k];
  $('ppitch').textContent = `${pl(shop.need, 'штамп', 'штампи', 'штампів')}, і подарунок ваш: ${shop.reward.toLowerCase()}`; $('pqr').innerHTML = qrSvg(me.url + '/');
  count(); await glist();
}
async function glist() {
  const r = await call('owner/guests', { q: $('gq').value });
  $('glist').innerHTML = r.list.map(g => `<div class="row">${av(g.name)}<div class="grow">${esc(g.name)} ${level(g)}<small>${esc(g.phone)}, ${visits(g.visits)}${g.last ? ', останній ' + ago(g.last) : ''}</small></div><button class="text" data-del="guest" data-id="${g.id}">Видалити</button></div>`).join('') + (r.total > r.list.length ? `<p class="soft">Показано ${r.list.length} з ${r.total}. Уточніть пошук.</p>` : r.total ? '' : '<p class="soft">Нікого немає.</p>');
}
let gt; $('gq').oninput = () => { clearTimeout(gt); gt = setTimeout(() => glist().catch(e => toast(e.message)), 300); };
$('fpromo').onsubmit = async e => { e.preventDefault(); await run(async () => { const r = await call('owner/promo', { title: $('ptitle').value, text: $('ptext').value, audience: $('paud').value }); e.target.reset(); await owner(); toast(`Акцію надіслано: ${guests(r.n)}, сповіщень на телефон: ${r.push}`); }, e.submitter); count(); };
$('own').addEventListener('click', e => {
  const b = e.target.closest('[data-del]'); if (!b) return;
  if (!b.dataset.sure) { const t = b.textContent; b.dataset.sure = 1; b.textContent = 'Точно?'; setTimeout(() => { delete b.dataset.sure; b.textContent = t; }, 4000); return; }
  const id = +b.dataset.id;
  run(async () => { if (b.dataset.del === 'promo') await call('owner/promo/delete', { id }); if (b.dataset.del === 'staff') await call('owner/staff/off', { id }); if (b.dataset.del === 'guest') await call('owner/guest/delete', { guest: id }); await owner(); }, b);
});
$('fstaff').onsubmit = e => { e.preventDefault(); run(async () => { await call('owner/staff', { name: $('sname').value, login: $('slogin').value, password: $('spass').value }); e.target.reset(); await owner(); toast('Готово. Передайте баристі адресу, логін і пароль'); }, e.submitter); };
$('fshop').oninput = () => { $('fshop').dataset.dirty = 1; };
$('fshop').onsubmit = e => { e.preventDefault(); run(async () => { const b = {}; for (const k of ['name', 'reward', 'contact']) b[k] = $('s_' + k).value; for (const k of ['need', 'silverAt', 'silverPct', 'goldAt', 'goldPct']) b[k] = +$('s_' + k).value; await call('owner/shop', b); delete $('fshop').dataset.dirty; await owner(); toast('Збережено'); }, e.submitter); };
$('print').onclick = () => print();
boot();
