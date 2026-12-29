"use strict";
/* Чиста логіка: розбір вивантажень каси, агрегація, демо-дані. Без DOM.
   Рядок продажу: {d:'РРРР-ММ-ДД', h:година|null, o:чек|null, i:товар, c:категорія, q, a:сума після знижки, s:знижка, k:собівартість рядка|null, g:гість|null, p:4 цифри тел., b:карткою, w:на рахунок (у цій кав'ярні так закривають їжу персоналу); b і w є, лише якщо каса їх передала} */
const D = (() => {
  const pad = n => String(n).padStart(2, "0");
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const toDate = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const add = (s, n) => { const d = toDate(s); d.setDate(d.getDate() + n); return iso(d); };
  const diff = (a, b) => Math.round((toDate(b) - toDate(a)) / 864e5);
  const range = (a, b) => { const r = []; for (let d = a; d <= b; d = add(d, 1)) r.push(d); return r; };

  function num(v) {
    if (typeof v === "number") return isFinite(v) ? v : null;
    let s = String(v ?? "").replace(/[\s\u00a0\u202f'’]/g, "").replace(/[−–]/g, "-");
    const neg = /^\(.*\)$/.test(s);
    s = s.replace(/[^\d.,-]/g, "").replace(/[.,]+$/, "");
    if (!/\d/.test(s)) return null;
    const c = s.lastIndexOf(","), p = s.lastIndexOf(".");
    if (c >= 0 && p >= 0) s = c > p ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
    else if (s.split(",").length > 2) s = s.replace(/,/g, "");
    else if (s.split(".").length > 2) s = s.replace(/\./g, "");
    else s = s.replace(",", ".");
    const n = Number(s);
    return isFinite(n) ? (neg ? -n : n) : null;
  }
  // -> {d, h}; числа - це дати Excel
  function when(v) {
    if (typeof v === "number") {
      if (v > 0 && v < 1) return { d: null, h: Math.floor(v * 24 + 1e-6) };
      if (v < 30000 || v > 80000) return null;
      const u = new Date(Math.round((Math.floor(v) - 25569) * 864e5)), f = v % 1;
      return { d: u.toISOString().slice(0, 10), h: f ? Math.floor(f * 24 + 1e-6) : null };
    }
    const s = String(v ?? "").trim();
    let m, d = null;
    if ((m = s.match(/(\d{4})[-./](\d{1,2})[-./](\d{1,2})/))) d = [m[1], m[2], m[3]];
    else if ((m = s.match(/(\d{1,2})[-./](\d{1,2})[-./](\d{4}|\d{2})(?!\d)/))) d = [m[3].length === 2 ? "20" + m[3] : m[3], m[2], m[1]];
    if (d && (+d[1] < 1 || +d[1] > 12 || +d[2] < 1 || +d[2] > 31)) d = null;
    const t = s.match(/(?:^|[ T,])(\d{1,2}):\d{2}/);
    if (!d && !t) return null;
    return { d: d ? `${d[0]}-${pad(d[1])}-${pad(d[2])}` : null, h: t && +t[1] < 24 ? +t[1] : null };
  }

  const FIELDS = [
    ["date", "Дата (або дата й час)", /^(дата|date)|дата.*(чек|продаж|час|закр)|closed|created|datetime/i],
    ["time", "Час", /^(час|время|time|година)/i],
    ["order", "Номер чека", /(чек|замовл|заказ|receipt|order|рахун).*(№|номер|number|id|#)|(№|номер|no\.?|id).*(чек|замовл|заказ|receipt|order|рахун)|^(чек|receipt|order|замовлення)$/i],
    ["item", "Товар або страва", /товар|страв|блюд|номенклат|позиц|найменув|наимен|назва|product|item|dish/i],
    ["cat", "Категорія", /катег|груп|categ|group/i],
    ["qty", "Кількість", /кільк|кол-?во|количес|к-?сть|qty|quant|count/i],
    ["amount", "Сума після знижки", /(сума|сумма|total|amount).*(зі зниж|після|со скид|оплат|до спл|paid|net)|^(сума|сумма|total|amount|виручка|выручка|оплачено|разом|всього|до сплати)/i],
    ["price", "Ціна за одиницю", /^(ціна|цена|price)/i],
    ["disc", "Знижка, ₴", /зниж|скидк|discount/i],
    ["cost", "Собівартість рядка", /собів|себест|cost/i],
    ["guest", "Гість", /гіст|гост|клієнт|клиент|customer|client|guest/i],
    ["phone", "Телефон гостя", /телеф|phone|моб/i],
    ["card", "Оплачено карткою, ₴", /^(карткою|безготів|card)/i],
    ["owed", "Записано на персонал, ₴", /^на рахунок/i],
  ];
  function guess(rows) {
    let best = { head: 0, map: {}, n: -1 };
    rows.slice(0, 25).forEach((r, ri) => {
      const map = {}, used = new Set();
      for (const [k, , re] of FIELDS) {
        const i = r.findIndex((c, ci) => !used.has(ci) && typeof c === "string" && c.trim().length < 60 && re.test(c.trim()));
        if (i >= 0) { map[k] = i; used.add(i); }
      }
      const n = Object.keys(map).length;
      if (n > best.n) best = { head: ri, map, n };
    });
    return best;
  }
  const TOTAL = /^(разом|всього|усього|итого|всего|підсумок|total)(\s|:|$)/i;
  function parse(rows, head, map, day) {
    const out = [], bad = { date: 0, amount: 0, total: 0 };
    let last = null, order = null;
    const at = (r, k) => map[k] == null ? "" : r[map[k]] ?? "";
    const txt = (r, k) => String(at(r, k)).trim();
    for (const r of rows.slice(head + 1)) {
      if (!r.some(c => String(c ?? "").trim())) continue;
      if (r.some(c => TOTAL.test(String(c ?? "").trim()))) { bad.total++; continue; }
      let w = map.date == null ? { d: day, h: null } : when(at(r, "date"));
      if (map.date != null && (!w || !w.d)) {
        // дата вказана лише в першому рядку чека
        if (last && !txt(r, "date") && txt(r, "item")) w = { ...last }; else { bad.date++; continue; }
      }
      if (map.time != null) { const t = when(at(r, "time")); if (t && t.h != null) w.h = t.h; }
      const fresh = map.date == null || txt(r, "date");
      last = { ...w };
      const o = txt(r, "order"); if (o) order = o; else if (fresh) order = null;
      const q = map.qty == null ? 1 : num(at(r, "qty")) ?? 1, s = num(at(r, "disc"));
      let a = map.amount == null ? null : num(at(r, "amount"));
      if (a == null && map.price != null) { const p = num(at(r, "price")); if (p != null) a = p * q - Math.abs(s || 0); }
      if (a == null) { bad.amount++; continue; }
      const tel = txt(r, "phone").replace(/\D/g, "").slice(-4);
      out.push({ d: w.d, h: w.h, o: order, i: txt(r, "item").slice(0, 120) || "Без назви", c: txt(r, "cat").slice(0, 80) || "Без категорії", q, a, s: Math.abs(s || 0), k: map.cost == null ? null : num(at(r, "cost")), g: txt(r, "guest").slice(0, 80) || (tel ? "Гість" : null), p: tel });
      const card = map.card == null ? null : num(at(r, "card")); if (card != null) Object.assign(out.at(-1), { b: card, w: num(at(r, "owed")) || 0 });
    }
    return { rows: out, bad };
  }

  // Стисле зберігання: один документ на день
  function pack(d, rows) {
    const t = [], ix = new Map(), id = s => { if (s == null) return -1; if (!ix.has(s)) { ix.set(s, t.length); t.push(s); } return ix.get(s); };
    const l = rows.map(r => [r.h ?? -1, id(r.o), id(r.i), id(r.c), r.q, r.a, r.s, r.k, id(r.g), id(r.p || null), ...(r.b == null && !r.w ? [] : [r.b ?? null, r.w || 0])]);
    return { d, t, l: JSON.stringify(l) };
  }
  function unpack(x) {
    const s = i => i < 0 ? null : x.t[i];
    return JSON.parse(x.l).map(l => ({ d: x.d, h: l[0] < 0 ? null : l[0], o: s(l[1]), i: s(l[2]), c: s(l[3]), q: l[4], a: l[5], s: l[6], k: l[7], g: s(l[8]), p: s(l[9]) || "", ...(l.length > 10 ? { b: l[10], w: l[11] } : {}) }));
  }

  // Собівартість рядка; ціна з каси, що понад удвічі більша за ціну продажу, це помилка в рецепті (наприклад, грами замість літрів)
  const isOdd = (r, costs) => costs.get(r.i) == null && r.k != null && r.a + r.s > 0 && r.k > (r.a + r.s) * 2;
  const costOf = (r, costs) => costs.get(r.i) != null ? costs.get(r.i) * r.q : isOdd(r, costs) ? null : r.k;
  // У касі порція і заморожений кілограм часто мають одну назву, а собівартість у них різна
  const frozen = r => r.c === "Напівфабрикати" ? { ...r, i: r.i + " (заморожені)" } : r;
  // Їжа персоналу окремо від продажів: у виручку не входить, продукти рахуються за собівартістю
  function split(rows, costs) {
    const sales = [], staff = new Map();
    for (const raw of rows) {
      const r = frozen(raw);
      if (!(r.w > 0)) { sales.push(r); continue; }
      const p = r.a > 0 ? Math.min(1, r.w / r.a) : 1, x = staff.get(r.d) || { a: 0, k: 0, orders: new Set() };
      staff.set(r.d, x); x.a += r.w; x.k += (costOf(r, costs) || 0) * p; if (r.o) x.orders.add(r.o);
      if (p < .999) sales.push({ ...r, a: r.a - r.w, q: r.q * (1 - p), s: r.s * (1 - p), k: r.k == null ? null : r.k * (1 - p), w: 0 });
    }
    return { sales, staff };
  }

  function agg(byDay, days, costs) {
    const x = { rev: 0, qty: 0, disc: 0, cost: 0, known: 0, items: new Map(), cats: new Map(), hours: Array(24).fill(0), hOrders: Array.from({ length: 24 }, () => new Set()), day: {}, orders: new Set(), guests: new Set(), odd: new Set(), card: 0, owed: 0, paid: 0, noOrder: 0, noHour: 0, lines: 0 };
    for (const d of days) {
      let rev = 0; const os = new Set(); let cost = 0, known = 0, qty = 0, disc = 0, card = 0, owed = 0, paid = 0;
      for (const r of byDay.get(d) || []) {
        const k = costOf(r, costs);
        if (isOdd(r, costs)) x.odd.add(r.i);
        if (r.b != null) { card += r.b; owed += r.w; paid += r.a; }
        x.lines++; rev += r.a; qty += r.q; disc += r.s;
        if (k != null) { cost += k; known += r.a; }
        if (r.o) os.add(r.o); else x.noOrder++;
        if (r.h != null) { x.hours[r.h] += r.a; if (r.o) x.hOrders[r.h].add(d + r.o); } else x.noHour++;
        if (r.g) x.guests.add(r.g + "|" + r.p);
        let it = x.items.get(r.i);
        if (!it) x.items.set(r.i, it = { i: r.i, c: r.c, q: 0, a: 0, k: 0, kr: 0, day: {} });
        it.q += r.q; it.a += r.a; it.day[d] = (it.day[d] || 0) + r.q; if (k != null) { it.k += k; it.kr += r.a; }
        x.cats.set(r.c, (x.cats.get(r.c) || 0) + r.a);
      }
      for (const o of os) x.orders.add(d + o);
      x.rev += rev; x.qty += qty; x.disc += disc; x.cost += cost; x.known += known; x.card += card; x.owed += owed; x.paid += paid;
      x.day[d] = { rev, orders: os.size, qty, disc, cost, known, card, owed, paid };
    }
    x.n = x.noOrder ? null : x.orders.size;
    x.avg = x.n ? x.rev / x.n : null;
    return x;
  }
  // Витрати за період. Місячні суми розподіляються по днях місяця.
  // rep: "month" – щомісяця, "day" – кожен день, коли були продажі, "week" – так само, але без суботи й неділі; починаючи з дати d
  function spend(exp, days, by) {
    const m = new Map(), day = {}; let sum = 0;
    const set = new Set(days);
    const put = (e, d, a) => {
      let c = m.get(e.cat); if (!c) m.set(e.cat, c = { cat: e.cat, a: 0, sup: new Map(), day: {} });
      c.a += a; sum += a; c.day[d] = (c.day[d] || 0) + a; day[d] = (day[d] || 0) + a;
      const s = e.sup || "Без постачальника"; c.sup.set(s, (c.sup.get(s) || 0) + a);
    };
    for (const e of exp) {
      if (e.rep) {
        for (const d of days) {
          if (d < e.d) continue;
          if (e.rep === "month") put(e, d, e.a / new Date(+d.slice(0, 4), +d.slice(5, 7), 0).getDate());
          else if (by?.get(d)?.length && (e.rep === "day" || toDate(d).getDay() % 6)) put(e, d, e.a);
        }
        continue;
      }
      if (!e.monthly) { if (set.has(e.d)) put(e, e.d, e.a); continue; }
      const dt = toDate(e.d), n = new Date(dt.getFullYear(), dt.getMonth() + 1, 0).getDate();
      for (const d of days) if (d.slice(0, 7) === e.d.slice(0, 7)) put(e, d, e.a / n);
    }
    return { sum, day, list: [...m.values()].sort((a, b) => b.a - a.a) };
  }

  // Заробіток по годинах: витрати дня ділимо порівну на години роботи. open = [будні з, до, вихідні з, до].
  // Беремо лише дні з продажами; limit(d) – перша година, за яку даних ще немає (для сьогодні)
  function hourly(by, days, exp, costs, open, limit = () => 24) {
    const h = Array.from({ length: 24 }, () => ({ rev: 0, cost: 0, fix: 0, on: false })), list = days.filter(d => by.get(d)?.length), day = spend(exp, list, by).day; let fix = 0, len = 0;
    for (const d of list) {
      const [a, b] = toDate(d).getDay() % 6 ? open : open.slice(2), to = limit(d), one = (day[d] || 0) / (b - a);
      fix += day[d] || 0; len += b - a;
      for (let i = a; i < Math.min(b, to); i++) { h[i].fix += one; h[i].on = true; }
      for (const r of by.get(d)) if (r.h != null && r.h < to) { h[r.h].rev += r.a; h[r.h].cost += costOf(r, costs) || 0; h[r.h].on = true; }
    }
    let sum = 0;
    return { days: list.length, one: len ? fix / len : 0, rows: h.map((x, i) => ({ h: i, ...x })).filter(x => x.on).map(x => { const res = x.rev - x.cost - x.fix; return { ...x, res, sum: sum += res }; }) };
  }

  function demo(today) {
    let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const menu = [["Капучино", "Кава", 75, 17, 20], ["Лате", "Кава", 85, 20, 17], ["Американо", "Кава", 55, 9, 12], ["Флет вайт", "Кава", 90, 21, 10], ["Еспресо", "Кава", 50, 8, 6], ["Сирники зі сметаною", "Сніданки", 165, 52, 8], ["Шакшука", "Сніданки", 185, 61, 5], ["Гранола з йогуртом", "Сніданки", 145, 47, 3], ["Круасан класичний", "Випічка", 70, 19, 12], ["Круасан з мигдалем", "Випічка", 105, 33, 6], ["Тост з авокадо", "Тости", 175, 68, 5], ["Тост з лососем", "Тости", 225, 96, 3], ["Какао", "Напої", 85, 22, 5], ["Матча лате", "Напої", 115, 34, 5], ["Лимонад", "Напої", 95, 21, 3], ["Чізкейк", "Десерти", 130, 44, 6]];
    const W = menu.reduce((a, m) => a + m[4], 0), names = ["Олена", "Андрій", "Марія", "Ігор", "Тетяна", "Богдан", "Ірина", "Юлія", "Максим", "Софія", "Дмитро", "Наталія"], L = "АБВГДЗКЛМНОПРСТШ";
    const people = Array.from({ length: 240 }, (_, i) => ({ g: names[i % 12] + " " + L[(i * 7) % 16] + ".", p: String(1000 + Math.floor(R() * 8999)), from: Math.floor(R() * 90), to: R() < .3 ? 25 + Math.floor(R() * 95) : 0, w: .2 + R() }));
    const HW = [6, 10, 9, 7, 6, 7, 5, 4, 4, 3, 4, 4, 3, 2], rows = [], first = add(today, -121);
    for (let n = 0; n < 121; n++) {
      const d = add(first, n), wd = toDate(d).getDay(), cnt = Math.round((wd === 0 || wd === 6 ? 128 : 98) * (1 + n / 900) * (.9 + R() * .2));
      const act = people.filter(p => n >= p.from && 120 - n >= p.to);
      for (let o = 1; o <= cnt; o++) {
        let t = R() * 74, h = 0; while ((t -= HW[h]) > 0 && h < 13) h++;
        const p = R() < .32 && act.length ? act[Math.floor(R() * act.length)] : null, dc = p && R() < .5 ? .1 : 0, c = 1 + (R() < .5) + (R() < .2);
        for (let j = 0; j < c; j++) {
          let w = R() * W, m = 0; while ((w -= menu[m][4]) > 0 && m < 15) m++;
          if (menu[m][0] === "Матча лате" && n < 108 && R() < .5) m = 0;
          if (menu[m][0] === "Шакшука" && n > 113 && R() < .55) m = 5;
          const [i, cat, pr, k] = menu[m];
          rows.push({ d, h: 8 + h, o: String(o), i, c: cat, q: 1, a: Math.round(pr * (1 - dc) * 100) / 100, s: pr * dc, k, g: p?.g || null, p: p?.p || "" });
        }
      }
    }
    const exp = [], months = [...new Set(rows.map(r => r.d.slice(0, 7)))];
    for (const m of months) for (const [cat, sup, a] of [["Оплата праці", "Команда", 148000], ["Оренда", "Орендодавець", 62000], ["Єдиний податок", "Податкова", 27000], ["Військовий збір", "Податкова", 5400], ["ЄСВ", "Податкова", 19000], ["Комунальні", "Електроенергія", 17500], ["Комунальні", "Вода й тепло", 6400], ["Еквайринг", "Банк", 7100], ["Маркетинг", "Реклама", 9000], ["Господарські", "Пакування", 12500]]) exp.push({ id: m + cat + sup, d: m + "-01", cat, sup, a, monthly: true });
    return { rows, exp };
  }
  /* пакет із каси: "K1.<iv+aes>.<hmac>" */
  const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function open(token, key) {
    const [v, body, mac] = token.split("."), k = b64(key), c = crypto.subtle, b = b64(body || "");
    if (v !== "K1" || k.length !== 64) throw new Error("format");
    const hk = await c.importKey("raw", k.slice(32), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    if (!await c.verify("HMAC", hk, b64(mac || ""), b)) throw new Error("mac");
    const ak = await c.importKey("raw", k.slice(0, 32), "AES-CBC", false, ["decrypt"]);
    const zip = await c.decrypt({ name: "AES-CBC", iv: b.slice(0, 16) }, ak, b.slice(16));
    const text = await new Response(new Blob([zip]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
    const [d, at, ...l] = text.split("\n"), t = l.map(x => x.split(";")), g = guess(t);
    return { d, at, rows: parse(t, g.head, g.map, d).rows };
  }
  return { open, split, iso, toDate, add, diff, range, num, when, FIELDS, guess, parse, pack, unpack, agg, spend, hourly, demo };
})();
if (typeof module !== "undefined") module.exports = D;
