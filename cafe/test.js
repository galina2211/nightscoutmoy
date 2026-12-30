// node test.js
const D = require("./data.js"), A = require("assert");
A.equal(D.num("1 234,50 ₴"), 1234.5); A.equal(D.num("1,234.50"), 1234.5); A.equal(D.num("1.234,50"), 1234.5); A.equal(D.num("2,000"), 2); A.equal(D.num("-75,00 грн."), -75); A.equal(D.num(""), null);
A.deepEqual(D.when("21.12.2026 09:15:02"), { d: "2026-12-21", h: 9 }); A.deepEqual(D.when("2026-12-21T23:59"), { d: "2026-12-21", h: 23 }); A.deepEqual(D.when(46377.5), { d: "2026-12-21", h: 12 }); A.equal(D.when("кава"), null);
const t = [["Звіт за день"], ["Дата", "№ чека", "Товар", "Категорія", "Кількість", "Ціна", "Знижка", "Сума", "Клієнт", "Телефон"],
 ["21.12.2026 09:15", 1, "Лате", "Кава", "2", "85,00", "17,00", "153,00", "Олена К.", "+380 67 555 12 34"], ["", "", "Круасан", "Випічка", 1, 70, 0, 70, "", ""], ["21.12.2026 10:05", 2, "Лате", "Кава", 1, 85, 0, "", "", ""], ["Разом", "", "", "", 4, "", "", 308]];
const g = D.guess(t); A.equal(g.head, 1); A.deepEqual(g.map, { date: 0, order: 1, item: 2, cat: 3, qty: 4, amount: 7, price: 5, disc: 6, guest: 8, phone: 9 });
const p = D.parse(t, g.head, g.map); A.equal(p.rows.length, 3); A.equal(p.bad.total, 1); A.equal(p.rows[0].p, "1234");
A.deepEqual(D.unpack(JSON.parse(JSON.stringify(D.pack("2026-12-21", p.rows)))), p.rows);
const x = D.agg(new Map([["2026-12-21", p.rows]]), ["2026-12-21"], new Map([["Лате", 20]]));
A.equal(x.rev, 308); A.equal(x.n, 2); A.equal(x.cost, 60); A.equal(x.known, 238); A.equal(x.hours[9], 223);
A.equal(Math.round(D.spend([{ d: "2026-12-01", a: 3100, cat: "Оренда", monthly: true }, { d: "2026-11-01", a: 9, cat: "Оренда", monthly: true }], D.range("2026-12-01", "2026-12-10")).sum), 1000);
const by = new Map([["2026-12-30", [1]], ["2027-01-02", [1]]]), rp = [{ d: "2026-12-30", a: 3100, cat: "О", rep: "month" }, { d: "2026-12-30", a: 50, cat: "З", rep: "day" }];
A.equal(Math.round(D.spend(rp, D.range("2026-12-20", "2027-01-03"), by).sum), 600);
A.equal(D.spend([{ d: "2026-12-01", a: 400, cat: "З", rep: "week" }], D.range("2026-12-21", "2026-12-27"), new Map(D.range("2026-12-21", "2026-12-27").map(d => [d, [1]]))).sum, 2000);
const od = D.agg(new Map([["d", [{ i: "Пиво", c: "А", q: 1, a: 50, s: 0, k: 35000 }, { i: "Чай", c: "А", q: 1, a: 50, s: 0, k: 60 }]]]), ["d"], new Map()); A.equal(od.cost, 60); A.deepEqual([...od.odd], ["Пиво"]);
const pt = [["Дата", "Номер чека", "Товар", "Сума після знижки", "Гість", "Телефон", "Карткою", "На рахунок клієнта"], ["2026-12-21", 1, "Борщ", 100, "", "", "60.00", "0.00"], ["2026-12-22", 2, "Чай", 50, "", "", "0.00", "50.00"], ["2026-12-22", 3, "Чай", 50, "", "", "", ""]];
const pg = D.guess(pt), pp = D.parse(pt, pg.head, pg.map).rows; A.equal(pg.map.amount, 3); A.equal(pg.map.card, 6); A.equal(pg.map.owed, 7); A.deepEqual(D.unpack(D.pack("2026-12-21", pp.slice(0, 1))), pp.slice(0, 1));
const pa = D.agg(new Map([["2026-12-21", pp.slice(0, 1)], ["2026-12-22", pp.slice(1)]]), ["2026-12-21", "2026-12-22"], new Map()); A.deepEqual([pa.card, pa.owed, pa.paid, pa.rev], [60, 50, 150, 200]);
const sp = D.split([{ d: "2026-12-21", o: "1", i: "Борщ", q: 2, a: 200, s: 0, k: 30, b: 0, w: 200 }, { d: "2026-12-21", o: "2", i: "Чай", q: 2, a: 100, s: 0, k: 20, b: 50, w: 50 }, { d: "2026-12-21", o: "3", i: "Чай", q: 1, a: 50, s: 0, k: 10 }], new Map([["Борщ", 20]]));
A.deepEqual([sp.sales.length, sp.sales[0].a, sp.sales[0].q, sp.sales[0].k, sp.staff.get("2026-12-21").a, sp.staff.get("2026-12-21").k], [2, 50, 1, 10, 250, 50]);
const fz = D.split([{ d: "d", o: "1", i: "Вареники", c: "Вареники", q: 1, a: 105, s: 0, k: 27 }, { d: "d", o: "1", i: "Вареники", c: "Напівфабрикати", q: 1, a: 135, s: 0, k: 13 }], new Map());
A.deepEqual(fz.sales.map(r => r.i), ["Вареники", "Вареники (заморожені)"]);
const hb = new Map([["2026-12-21", [{ i: "Борщ", q: 1, a: 300, s: 0, k: 100, h: 8 }, { i: "Чай", q: 1, a: 50, s: 0, k: 10, h: 9 }, { i: "Чай", q: 1, a: 50, s: 0, k: 10, h: 10 }]]]);
const hh = D.hourly(hb, ["2026-12-20", "2026-12-21"], [{ d: "2026-12-01", a: 1000, cat: "Оренда", rep: "day" }], new Map(), [8, 20, 9, 20], () => 10);
A.deepEqual([hh.days, hh.one.toFixed(1), hh.rows.length, hh.rows[0].res.toFixed(1), hh.rows[1].res.toFixed(1), hh.rows[1].sum.toFixed(1)], [1, "83.3", 2, "116.7", "-43.3", "73.3"]);
A.equal(Math.round(D.hourly(hb, ["2026-12-21"], [{ d: "2026-12-01", a: 1000, cat: "Оренда", rep: "day" }], new Map(), [8, 20, 9, 20]).rows.at(-1).sum), -720);
const wo = { d: "2026-12-21", h: 9, o: "1", i: "Чай", c: "А", q: 1, a: 50, s: 0, k: null, g: null, p: "", b: null, w: 50 }; A.deepEqual(D.unpack(D.pack(wo.d, [wo])), [wo]);
const m = D.demo("2026-12-27");
const Adv = require("./advice.js"), dby = new Map(); for (const r of m.rows) { if (!dby.has(r.d)) dby.set(r.d, []); dby.get(r.d).push(r); }
const ad = Adv.advise({ by: dby, exp: m.exp, costs: new Map(), open: [8, 20, 9, 20], end: "2026-12-26" }); A.ok(ad.tips.length > 3); A.ok(ad.tips.every(t => t.steps.length && Number.isFinite(t.sum) && !/NaN|undefined|null|Infinity/.test(t.title + t.why + t.steps.join() + t.how)));
A.equal(Adv.advise({ by: new Map(), exp: [], costs: new Map(), open: [8, 20, 9, 20], end: "2026-12-26" }), null); A.equal(m.rows.at(-1).d, "2026-12-26");
const big = D.pack("x", m.rows.filter(r => r.d === "2026-12-26")); console.log("ok; демо рядків", m.rows.length, "байт/день", JSON.stringify(big).length);
